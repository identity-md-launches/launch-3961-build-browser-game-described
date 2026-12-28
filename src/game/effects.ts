// What fills the air: dust in the lamp light, a puff when paper lands, sparks and
// a ripple when a dot meets the stamp, and paper scraps when a sheet is done.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Vec } from './geometry';
import { PALETTE } from './palette';
import { grainTextures, rippleTexture, softTexture } from './textures';

const MOTES: Record<Kit['quality'], number> = { low: 24, medium: 70, high: 130 };
const SPARKS = 160;
const SCRAPS = 120;
const RIPPLES = 5;

interface Spark { x: number; y: number; z: number; vx: number; vy: number; vz: number; life: number; full: number; r: number; g: number; b: number }
interface Scrap { readonly at: THREE.Object3D; vx: number; vy: number; vz: number; readonly spin: THREE.Vector3; life: number; floor: number }
interface Ripple { readonly mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>; life: number; reach: number }

const spread = (n: number) => (Math.random() - 0.5) * 2 * n;

export class Effects {
  readonly group = new THREE.Group();
  private readonly motes: THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>;
  private readonly motePlaces: THREE.BufferAttribute;
  private readonly sparks: Spark[] = [];
  private readonly sparkPlaces: THREE.BufferAttribute;
  private readonly sparkColours: THREE.BufferAttribute;
  private readonly sparkPoints: THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>;
  private nextSpark = 0;
  private readonly scraps: Scrap[] = [];
  private readonly scrapMesh: THREE.InstancedMesh;
  private nextScrap = 0;
  private readonly ripples: Ripple[] = [];
  private nextRipple = 0;
  private clock = 0;

  constructor(private readonly kit: Kit) {
    const soft = softTexture(kit, 0.2);
    const points = (count: number, size: number, opacity: number, coloured: boolean) => {
      const geometry = new THREE.BufferGeometry();
      const places = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
      const colours = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
      places.setUsage(THREE.DynamicDrawUsage);
      colours.setUsage(THREE.DynamicDrawUsage);
      geometry.setAttribute('position', places);
      if (coloured) geometry.setAttribute('color', colours);
      const material = new THREE.PointsMaterial({ map: soft, size, opacity, color: coloured ? 0xffffff : PALETTE.dust, vertexColors: coloured, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
      const cloud = new THREE.Points(geometry, material);
      cloud.frustumCulled = false;
      cloud.renderOrder = 50;
      this.group.add(cloud);
      return { cloud, places, colours };
    };
    const motes = points(MOTES.high, 0.075, 0.34, false);
    this.motes = motes.cloud;
    this.motePlaces = motes.places;
    for (let i = 0; i < MOTES.high; i += 1) motes.places.setXYZ(i, spread(9), spread(8), 0.4 + Math.random() * 6);
    const sparks = points(SPARKS, 0.1, 1, true);
    this.sparkPoints = sparks.cloud;
    this.sparkPlaces = sparks.places;
    this.sparkColours = sparks.colours;
    for (let i = 0; i < SPARKS; i += 1) this.sparks.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0, full: 1, r: 0, g: 0, b: 0 });

    const paper = grainTextures(kit, PALETTE.pointer, 55, 12, 0.12);
    this.scrapMesh = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(0.15, 0.1),
      new THREE.MeshStandardMaterial({ map: paper.map, bumpMap: paper.bumpMap, roughness: 0.85, side: THREE.DoubleSide }), SCRAPS,
    );
    this.scrapMesh.castShadow = true;
    this.scrapMesh.frustumCulled = false;
    const tint = new THREE.Color();
    const tints = [PALETTE.paperFront, PALETTE.paperBack, PALETTE.brass, PALETTE.pointer];
    for (let i = 0; i < SCRAPS; i += 1) {
      const at = new THREE.Object3D();
      at.scale.setScalar(0);
      at.updateMatrix();
      this.scrapMesh.setMatrixAt(i, at.matrix);
      this.scrapMesh.setColorAt(i, tint.set(tints[i % tints.length]));
      this.scraps.push({ at, vx: 0, vy: 0, vz: 0, spin: new THREE.Vector3(spread(7), spread(7), spread(5)), life: 0, floor: 0 });
    }
    this.scrapMesh.visible = false;
    this.group.add(this.scrapMesh);

    const ring = rippleTexture(kit);
    for (let i = 0; i < RIPPLES; i += 1) {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: ring, transparent: true, depthWrite: false, fog: false }));
      mesh.renderOrder = 45;
      mesh.visible = false;
      this.group.add(mesh);
      this.ripples.push({ mesh, life: 0, reach: 1 });
    }
  }

  private spark(p: Vec, z: number, speed: number, up: number, colour: THREE.Color, bright: number, life: number): void {
    const one = this.sparks[this.nextSpark];
    this.nextSpark = (this.nextSpark + 1) % SPARKS;
    const turn = Math.random() * Math.PI * 2;
    const pace = speed * (0.35 + Math.random() * 0.65);
    one.x = p.x; one.y = p.y; one.z = z;
    one.vx = Math.cos(turn) * pace; one.vy = Math.sin(turn) * pace; one.vz = up * (0.4 + Math.random() * 0.8);
    one.full = life * (0.6 + Math.random() * 0.4);
    one.life = one.full;
    one.r = colour.r * bright; one.g = colour.g * bright; one.b = colour.b * bright;
  }

  /** Dust from under a flap, along the edge that lands. */
  puff(edge: ReadonlyArray<readonly [Vec, Vec]>, z: number): void {
    if (this.kit.reducedMotion) return;
    const dust = new THREE.Color(PALETTE.dust);
    const each = this.kit.quality === 'low' ? 1 : 3;
    for (const [p, q] of edge.slice(0, 14)) {
      for (let i = 0; i < each; i += 1) {
        const k = Math.random();
        this.spark({ x: p.x + (q.x - p.x) * k, y: p.y + (q.y - p.y) * k }, z, 0.9, 0.5, dust, 0.55, 0.7);
      }
    }
  }

  /** A dot has come down on the stamp. */
  dot(at: Vec, z: number): void {
    this.ripple(at, z, 2.4, PALETTE.stamp, 2.2);
    if (this.kit.reducedMotion) return;
    const gold = new THREE.Color(PALETTE.spark);
    for (let i = 0; i < 14; i += 1) this.spark(at, z + 0.05, 2.4, 1.6, gold, 2.6, 0.7);
  }

  /** The stamp has come down on a finished sheet. */
  sealed(at: Vec, z: number): void {
    this.ripple(at, z, 4.6, PALETTE.spark, 1.7);
    this.ripple(at, z, 3, PALETTE.stamp, 2.4);
    if (this.kit.reducedMotion) return;
    const gold = new THREE.Color(PALETTE.spark);
    for (let i = 0; i < 40; i += 1) this.spark(at, z + 0.05, 4.4, 2.4, gold, 3, 1);
    const count = this.kit.quality === 'low' ? 14 : 34;
    for (let i = 0; i < count; i += 1) {
      const turn = Math.random() * Math.PI * 2;
      const pace = 1.6 + Math.random() * 3;
      this.scrap({ x: at.x + Math.cos(turn) * 0.6, y: at.y + Math.sin(turn) * 0.6 }, z + 0.1, Math.cos(turn) * pace, Math.sin(turn) * pace, 2.5 + Math.random() * 3, z);
    }
  }

  /** Scraps drifting down over the whole desk, after the last sheet. */
  shower(dt: number, middle: Vec, reach: number): void {
    if (this.kit.reducedMotion || Math.random() > dt * 14) return;
    this.scrap({ x: middle.x + spread(reach), y: middle.y + spread(reach) }, 6, spread(0.4), spread(0.4), 0, 0.15);
  }

  private ripple(at: Vec, z: number, reach: number, colour: string, bright: number): void {
    const one = this.ripples[this.nextRipple];
    this.nextRipple = (this.nextRipple + 1) % RIPPLES;
    one.life = 1;
    one.reach = reach;
    one.mesh.position.set(at.x, at.y, z + 0.03);
    one.mesh.material.color.set(colour).multiplyScalar(this.kit.reducedMotion ? 1 : bright);
  }

  private scrap(p: Vec, z: number, vx: number, vy: number, vz: number, floor: number): void {
    const one = this.scraps[this.nextScrap];
    this.nextScrap = (this.nextScrap + 1) % SCRAPS;
    one.at.position.set(p.x, p.y, z);
    one.at.rotation.set(spread(3), spread(3), spread(3));
    one.vx = vx; one.vy = vy; one.vz = vz;
    one.life = 3.2;
    one.floor = floor;
  }

  update(dt: number): void {
    const calm = this.kit.reducedMotion;
    this.clock += dt;
    this.motes.geometry.setDrawRange(0, MOTES[this.kit.quality]);
    if (!calm) {
      const places = this.motePlaces;
      for (let i = 0; i < MOTES[this.kit.quality]; i += 1) {
        let x = places.getX(i) + Math.sin(this.clock * 0.3 + i) * 0.11 * dt + 0.05 * dt;
        const y = places.getY(i) + Math.cos(this.clock * 0.23 + i * 1.7) * 0.12 * dt;
        let z = places.getZ(i) + Math.sin(this.clock * 0.19 + i * 0.6) * 0.1 * dt;
        if (x > 9) x -= 18;
        if (z < 0.3 || z > 7) z = Math.min(7, Math.max(0.3, z));
        places.setXYZ(i, x, y, z);
      }
      places.needsUpdate = true;
    }
    let lit = false;
    this.sparks.forEach((one, i) => {
      if (one.life > 0) {
        lit = true;
        one.life -= dt;
        const drag = Math.exp(-2.6 * dt);
        one.vx *= drag; one.vy *= drag; one.vz = one.vz * drag - 1.2 * dt;
        one.x += one.vx * dt; one.y += one.vy * dt; one.z = Math.max(0.02, one.z + one.vz * dt);
      }
      const k = Math.max(0, one.life / one.full);
      this.sparkPlaces.setXYZ(i, one.x, one.y, one.z);
      this.sparkColours.setXYZ(i, one.r * k, one.g * k, one.b * k);
    });
    this.sparkPoints.visible = lit;
    if (lit) { this.sparkPlaces.needsUpdate = true; this.sparkColours.needsUpdate = true; }

    let flying = false;
    this.scraps.forEach((one, i) => {
      if (one.life <= 0) return;
      flying = true;
      one.life -= dt;
      const { at } = one;
      const landed = at.position.z <= one.floor + 0.03;
      if (landed) {
        at.position.z = one.floor + 0.03;
        at.rotation.set(0, 0, at.rotation.z);
      } else {
        const drag = Math.exp(-1.7 * dt);
        one.vx *= drag; one.vy *= drag;
        one.vz = Math.max(-1.9, one.vz - 7 * dt);
        at.position.x += (one.vx + Math.sin(this.clock * 5 + i) * 0.4) * dt;
        at.position.y += (one.vy + Math.cos(this.clock * 4 + i) * 0.3) * dt;
        at.position.z += one.vz * dt;
        at.rotation.x += one.spin.x * dt; at.rotation.y += one.spin.y * dt; at.rotation.z += one.spin.z * dt;
      }
      at.scale.setScalar(Math.min(1, Math.max(0, one.life) / 0.5));
      at.updateMatrix();
      this.scrapMesh.setMatrixAt(i, at.matrix);
    });
    this.scrapMesh.visible = flying;
    if (flying) this.scrapMesh.instanceMatrix.needsUpdate = true;

    for (const one of this.ripples) {
      one.life = Math.max(0, one.life - dt * 1.7);
      one.mesh.visible = one.life > 0;
      const k = 1 - one.life;
      one.mesh.scale.setScalar(calm ? 1.3 : 0.8 + (one.reach - 0.8) * (1 - (1 - k) ** 3));
      one.mesh.material.opacity = one.life ** 1.4 * 0.8;
    }
  }
}

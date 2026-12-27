// The desk the paper lies on: the cutting mat, the lamp, and the stamp.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { Kit } from '../platform/kit/types';
import type { Vec } from './geometry';
import { PALETTE } from './palette';
import { matTextures, sealTexture, stampTexture } from './textures';

const MAT_SIZE = 60;

export class Table {
  readonly scene = new THREE.Scene();
  private readonly lamp: THREE.SpotLight;
  private readonly mat: { colour: THREE.Texture; relief: THREE.Texture };
  /** Printed on the mat, so it is hidden while a lifted flap stands over it. */
  private readonly printed: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshStandardMaterial>;
  /** The same mark showing through the paper that lies on it. */
  private readonly through: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  private readonly seal: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  private glow = 0;
  private lampBase = 0;

  constructor(private readonly kit: Kit) {
    const { scene } = this;
    scene.background = new THREE.Color(PALETTE.mat).multiplyScalar(0.3);
    const maker = new THREE.PMREMGenerator(kit.renderer);
    const room = new RoomEnvironment();
    scene.environment = maker.fromScene(room, 0.04).texture;
    scene.environmentIntensity = 0.1;
    room.dispose();
    maker.dispose();

    this.mat = matTextures(kit);
    for (const texture of [this.mat.colour, this.mat.relief]) texture.repeat.set(MAT_SIZE / 10, MAT_SIZE / 10);
    const mat = new THREE.Mesh(
      new THREE.PlaneGeometry(MAT_SIZE, MAT_SIZE),
      new THREE.MeshStandardMaterial({ map: this.mat.colour, bumpMap: this.mat.relief, bumpScale: 0.6, roughness: 0.82 }),
    );
    mat.position.z = -0.03;
    mat.receiveShadow = true;
    scene.add(mat);

    // A desk lamp, up and to the left: the middle of the mat is lit and the far corners fall away.
    this.lamp = new THREE.SpotLight(PALETTE.lamp, 3, 0, 0.62, 1, 0);
    this.lamp.position.set(-5, 6.5, 13);
    this.lamp.target.position.set(0, 0, 0);
    this.lamp.castShadow = true;
    this.lamp.shadow.camera.near = 5;
    this.lamp.shadow.camera.far = 26;
    this.lamp.shadow.bias = -0.0004;
    this.lamp.shadow.normalBias = 0.03;
    this.lamp.shadow.radius = 5;
    scene.add(this.lamp, this.lamp.target);
    scene.add(new THREE.HemisphereLight(PALETTE.sky, PALETTE.mat, 0.55));

    const stamp = stampTexture(kit);
    const square = new THREE.PlaneGeometry(1, 1);
    this.printed = new THREE.Mesh(square, new THREE.MeshStandardMaterial({ map: stamp, transparent: true, roughness: 0.7, depthWrite: false }));
    this.printed.position.z = -0.02;
    this.printed.receiveShadow = true;
    this.through = new THREE.Mesh(square, new THREE.MeshBasicMaterial({ map: stamp, transparent: true, depthWrite: false, toneMapped: false }));
    this.through.renderOrder = 20;
    this.seal = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({ map: sealTexture(kit), transparent: true, depthTest: false, depthWrite: false, toneMapped: false }));
    this.seal.renderOrder = 30;
    this.seal.visible = false;
    scene.add(this.printed, this.through, this.seal);
    this.setQuality();
  }

  /** Reads the player's quality setting. Called at the start of each run. */
  setQuality(): void {
    const size = this.kit.quality === 'high' ? 2048 : 1024;
    if (this.lamp.shadow.mapSize.x === size) return;
    this.lamp.shadow.mapSize.set(size, size);
    this.lamp.shadow.map?.dispose();
    this.lamp.shadow.map = null;
  }

  /** Lines the mat's grid up with the squares of a sheet this many squares wide. */
  alignTo(size: number): void {
    const shift = (size % 2) * 0.05;
    this.mat.colour.offset.set(shift, shift);
    this.mat.relief.offset.set(shift, shift);
  }

  setStamp(at: Vec): void {
    this.seal.visible = false;
    this.printed.position.set(at.x, at.y, this.printed.position.z);
    this.through.position.set(at.x, at.y, 0);
    this.seal.position.set(at.x, at.y, 0);
  }

  /** `height` is the top of the paper. A flap in the air hides what it passes over. */
  setPaper(height: number, inTheAir: boolean, opacity: number): void {
    this.through.position.z = height + 0.01;
    this.through.material.depthTest = inTheAir;
    this.through.material.opacity = opacity;
  }

  /** The stamp coming down: 0 is not there, 1 is pressed. */
  setSeal(k: number, height: number): void {
    this.seal.visible = k > 0;
    this.seal.position.z = height + 0.02;
    this.seal.scale.setScalar(1 + (1 - k) * 0.9);
    this.seal.rotation.z = -0.16 + (1 - k) * 0.3;
    this.seal.material.opacity = Math.min(1, k * 1.6);
  }

  /** Lights the stamp up for a moment: a dot landing on it, or the sheet stamped. */
  flash(strength: number): void {
    this.glow = Math.max(this.glow, strength);
  }

  /** Lets a flash die away: the lamp brightens and the mark swells, then both settle. */
  tick(dt: number): void {
    if (this.glow === 0) this.lampBase = this.lamp.intensity;
    this.glow = Math.max(0, this.glow - dt * 2.2);
    const k = this.kit.reducedMotion ? 0 : this.glow;
    this.lamp.intensity = this.lampBase * (1 + 0.28 * k);
    this.through.scale.setScalar(1 + 0.22 * k);
    this.printed.scale.setScalar(1 + 0.22 * k);
  }

  /** Carries the seal off with the sheet it is on. The mark on the mat stays. */
  slide(y: number, at: Vec): void {
    this.seal.position.y = at.y + y;
  }
}

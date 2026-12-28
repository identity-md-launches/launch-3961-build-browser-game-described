// The desk the paper lies on: the boards, the cutting mat, the lamp, and the stamp.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Kit } from '../platform/kit/types';
import type { Vec } from './geometry';
import { PALETTE } from './palette';
import { roomEnvironment } from './room';
import { matTextures, sealTexture, stampTexture, woodTextures } from './textures';

const DESK_SIZE = 84;
/** The mat is this many squares wide and tall, and this thick. Its top is just under the paper. */
const MAT_SQUARES = 10;
const MAT_THICK = 0.14;
const MAT_TOP = -0.03;
/** The lamp hangs up and to the left of whatever the paper has spread to, and swings after it. Moved by the table, read by the paper. */
export const LAMP_AT = new THREE.Vector3(-5, 6.5, 13);
const LAMP_OFF = LAMP_AT.clone();
const LAMP_POWER = 3;

type Mark = THREE.Mesh<THREE.PlaneGeometry, THREE.MeshStandardMaterial>;

export class Table {
  readonly scene = new THREE.Scene();
  readonly environment: THREE.Texture;
  private readonly lamp: THREE.SpotLight;
  private readonly fog = new THREE.Fog(PALETTE.night, 16, 26);
  private readonly mat = new THREE.Group();
  private matGoal = 0;
  /** Printed on the mat, so it is hidden while a lifted flap stands over it. */
  private readonly printed: Mark;
  /** The same mark showing through the paper that lies on it. */
  private readonly through: Mark;
  private readonly seal: Mark;
  private glow = 0;
  private sealGlow = 0;

  constructor(private readonly kit: Kit) {
    const { scene } = this;
    scene.background = new THREE.Color(PALETTE.night);
    scene.fog = this.fog;
    this.environment = roomEnvironment(kit);
    scene.environment = this.environment;
    scene.environmentIntensity = 0.14;

    const wood = woodTextures(kit);
    for (const texture of [wood.map, wood.bumpMap]) texture.repeat.set(DESK_SIZE / 13, DESK_SIZE / 13);
    const desk = new THREE.Mesh(
      new THREE.PlaneGeometry(DESK_SIZE, DESK_SIZE),
      new THREE.MeshStandardMaterial({ map: wood.map, bumpMap: wood.bumpMap, bumpScale: 1.6, roughness: 0.5 }),
    );
    desk.position.z = MAT_TOP - MAT_THICK;
    desk.receiveShadow = true;
    scene.add(desk);

    const print = matTextures(kit, MAT_SQUARES);
    const rubber = new THREE.Mesh(
      new RoundedBoxGeometry(MAT_SQUARES + 0.06, MAT_SQUARES + 0.06, MAT_THICK, 3, 0.06),
      new THREE.MeshStandardMaterial({ color: PALETTE.mat, bumpMap: print.relief, bumpScale: 0.5, roughness: 0.9 }),
    );
    rubber.position.z = MAT_TOP - MAT_THICK / 2 - 0.004;
    rubber.castShadow = true;
    rubber.receiveShadow = true;
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(MAT_SQUARES, MAT_SQUARES),
      new THREE.MeshStandardMaterial({ map: print.colour, bumpMap: print.relief, bumpScale: 0.7, roughness: 0.78 }),
    );
    face.position.z = MAT_TOP;
    face.receiveShadow = true;
    this.mat.add(rubber, face);
    scene.add(this.mat);

    // A desk lamp, up and to the left: the middle of the mat is lit and the far corners fall away.
    this.lamp = new THREE.SpotLight(PALETTE.lamp, LAMP_POWER, 0, 0.7, 1, 0);
    this.lamp.position.copy(LAMP_AT);
    this.lamp.target.position.set(0, 0, 0);
    this.lamp.castShadow = true;
    this.lamp.shadow.camera.near = 5;
    this.lamp.shadow.camera.far = 26;
    this.lamp.shadow.bias = -0.0002;
    this.lamp.shadow.normalBias = 0.012;
    this.lamp.shadow.radius = 3;
    scene.add(this.lamp, this.lamp.target);
    // The rainy evening through a window on the right: cool, and too weak to throw a shadow of its own.
    const evening = new THREE.DirectionalLight(PALETTE.window, 0.35);
    evening.position.set(9, -3, 6);
    scene.add(evening, new THREE.HemisphereLight(PALETTE.sky, PALETTE.mat, 0.62));

    const mark = stampTexture(kit);
    const square = new THREE.PlaneGeometry(1, 1);
    const inked = (map: THREE.Texture, roughness: number) => new THREE.MeshStandardMaterial({
      map, bumpMap: map, bumpScale: 0.4, roughness, transparent: true, depthWrite: false, emissiveMap: map, emissive: PALETTE.stamp, emissiveIntensity: 0,
    });
    this.printed = new THREE.Mesh(square, inked(mark, 0.7));
    this.printed.position.z = MAT_TOP + 0.01;
    this.printed.receiveShadow = true;
    this.through = new THREE.Mesh(square, inked(mark, 0.85));
    this.through.renderOrder = 20;
    this.seal = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), inked(sealTexture(kit), 0.55));
    this.seal.renderOrder = 30;
    this.seal.visible = false;
    scene.add(this.printed, this.through, this.seal);
    this.setQuality();
  }

  /** Reads the player's quality setting. Called at the start of each run. */
  setQuality(): void {
    const size = this.kit.quality === 'low' ? 1024 : 2048;
    if (this.lamp.shadow.mapSize.x === size) return;
    this.lamp.shadow.mapSize.set(size, size);
    this.lamp.shadow.map?.dispose();
    this.lamp.shadow.map = null;
  }

  /** Slides the mat so its grid meets the squares of a sheet this many squares wide. */
  alignTo(size: number): void {
    this.matGoal = (size % 2) * 0.5;
  }

  setStamp(at: Vec): void {
    this.seal.visible = false;
    this.printed.position.set(at.x, at.y, this.printed.position.z);
    this.through.position.set(at.x, at.y, 0);
  }

  /**
   * `height` is the top of the paper. A flap in the air, or the stamp itself, hides the mark it passes over;
   * a flap only lifted in the hand does not, or the player would lose sight of the goal.
   */
  setPaper(height: number, passing: boolean, opacity: number): void {
    this.through.material.depthTest = passing;
    this.through.position.z = height + 0.01;
    this.through.material.opacity = opacity;
  }

  /** The seal the stamp left, on the sheet: where it is, how large, and how high. */
  setSeal(at: Vec, height: number, scale: number): void {
    this.seal.visible = true;
    this.seal.position.set(at.x, at.y, height);
    this.seal.scale.setScalar(scale);
    this.seal.rotation.z = -0.16;
  }

  /** Lights the stamp up for a moment: a dot landing on it. */
  flash(strength: number): void { this.glow = Math.max(this.glow, strength); }

  /** Fresh ink on the seal: it shines, then dries. */
  flashSeal(): void { this.sealGlow = 1; this.glow = Math.max(this.glow, 1.2); }

  /**
   * `away` is how far the camera is from the desk: the dark closes in beyond the lamp, however far that is.
   * `middle` is the middle of what the paper takes up.
   */
  tick(dt: number, away: number, middle: Vec): void {
    this.fog.near = away * 1.01;
    this.fog.far = away * 1.8;
    this.glow = Math.max(0, this.glow - dt * 2.2);
    this.sealGlow = Math.max(0, this.sealGlow - dt * 1.1);
    const calm = this.kit.reducedMotion;
    const k = calm ? 0 : this.glow;
    this.lamp.intensity = LAMP_POWER * (1 + 0.2 * k);
    for (const mark of [this.printed, this.through]) {
      mark.scale.setScalar(1 + 0.22 * k);
      mark.material.emissiveIntensity = 0.12 + 1.6 * k * k;
    }
    this.seal.material.emissiveIntensity = 0.1 + (calm ? 0 : 1.7 * this.sealGlow ** 2);
    const near = calm ? 1 : 1 - Math.exp(-6 * dt);
    const x = this.mat.position.x + (this.matGoal - this.mat.position.x) * near;
    this.mat.position.set(x, x, 0);
    const swing = calm ? 1 : 1 - Math.exp(-3 * dt);
    const { target } = this.lamp;
    target.position.set(target.position.x + (middle.x - target.position.x) * swing, target.position.y + (middle.y - target.position.y) * swing, 0);
    LAMP_AT.copy(LAMP_OFF).add(target.position);
    this.lamp.position.copy(LAMP_AT);
  }
}

// Where the things on the desk stand, and what moves among them: they slide out
// of the way of the paper, tea steams, a moth keeps the player company, and the
// stamp comes down on a finished sheet.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Box } from './framing';
import type { Vec } from './geometry';
import { PropMaker } from './props';

const DESK = -0.03;

/**
 * A place beside the paper: which side of it, how far out from it, how far along, and which way round.
 * `wideOnly`: put away in a tall view, where the kit's buttons would lie over it. `tall`: how far along
 * it stands in a tall view instead, clear of the objective at the top left and the buttons at the bottom right.
 */
interface Berth { readonly side: 1 | -1; readonly out: number; readonly along: number; readonly turn: number; readonly wideOnly?: boolean; readonly tall?: number }
interface Standing { readonly group: THREE.Group; readonly berth: Berth }

const PERCHES: readonly Berth[] = [
  { side: -1, out: 1.5, along: -0.35, turn: 0.5 },
  { side: 1, out: 0.6, along: -2, turn: -0.7, tall: -0.9 },
  { side: -1, out: 1.45, along: 2.3, turn: 0.9, tall: -2.1 },
  { side: 1, out: 2.1, along: -1.9, turn: -2.4, tall: 3.6 },
];

/** Seconds from the call until the stamp touches the paper, until it lets go, and until it is back in its place. */
export const PRESS = { down: 0.34, up: 0.5, home: 1.15 } as const;

const smooth = (k: number) => { const n = Math.min(1, Math.max(0, k)); return n * n * (3 - 2 * n); };

export class Clutter {
  readonly group = new THREE.Group();
  private readonly things: Standing[] = [];
  private readonly steam: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>[];
  private readonly tool: { group: THREE.Group; patch: THREE.Mesh };
  private readonly toolHome = new THREE.Vector3();
  private readonly pile: { group: THREE.Group; show: (count: number) => void };
  private readonly moth: { group: THREE.Group; wings: [THREE.Group, THREE.Group] };
  private readonly mothFrom = new THREE.Vector3();
  private readonly mothTo = new THREE.Vector3();
  private perch = 0;
  private flight = 1;
  private restless = 12;
  private clock = 0;
  private settled = false;
  private pressing: { at: Vec; height: number; clock: number } | null = null;

  constructor(private readonly kit: Kit, environment: THREE.Texture, sheets: number) {
    const maker = new PropMaker(kit, environment);
    const cup = maker.cup();
    this.steam = cup.steam;
    this.tool = maker.stamp();
    this.pile = maker.pile(sheets);
    this.moth = maker.moth();
    this.stand(maker.rule(), { side: -1, out: 0.75, along: -0.15, turn: Math.PI / 2 + 0.03 });
    this.stand(cup.group, { side: -1, out: 2.75, along: -1.5, turn: 2.5 });
    this.stand(maker.pencil(), { side: -1, out: 2.1, along: 1.5, turn: 1.25, wideOnly: true });
    this.stand(this.tool.group, { side: 1, out: 1.15, along: 1.55, turn: 0, tall: 2.3 });
    this.stand(maker.bottle(), { side: 1, out: 2.75, along: 2, turn: 0.2, tall: 2.9 });
    this.stand(this.pile.group, { side: 1, out: 1.35, along: -0.45, turn: 0.06, tall: 0.75 });
    this.stand(maker.folder(), { side: 1, out: 2.95, along: -0.5, turn: 1.75, tall: 0.9 });
    this.group.add(this.moth.group);
  }

  /** Where a finished sheet is put. */
  get tray(): Vec { return this.pile.group.position; }

  filed(count: number): void { this.pile.show(count); }

  /** Brings the stamp down on the paper. */
  press(at: Vec, height: number): void { this.pressing = { at, height, clock: 0 }; }

  /** Sends the moth to another place. */
  startle(): void {
    if (this.kit.reducedMotion || this.flight < 1) return;
    this.perch = (this.perch + 1) % PERCHES.length;
    this.flight = 0;
    this.restless = 14 + Math.random() * 12;
    this.mothFrom.copy(this.moth.group.position);
  }

  private stand(group: THREE.Group, berth: Berth): void {
    this.group.add(group);
    this.things.push({ group, berth });
  }

  /** `room` is the part of the desk the paper needs. In a tall view things stand above and below it, not beside it. */
  update(dt: number, room: Box, tall: boolean): void {
    const calm = this.kit.reducedMotion;
    this.clock += dt;
    const near = this.settled && !calm ? 1 - Math.exp(-7 * dt) : 1;
    for (const { group, berth } of this.things) {
      group.visible = !(tall && berth.wideOnly);
      const goal = this.where(berth, room, tall);
      const at = group === this.tool.group ? this.toolHome : group.position;
      at.x += (goal.x - at.x) * near;
      at.y += (goal.y - at.y) * near;
      at.z = DESK;
      group.rotation.z = berth.turn + (tall ? Math.PI / 2 : 0);
    }
    this.moveTool(dt);
    this.moveMoth(dt, this.where(PERCHES[this.perch], room, tall), near);
    this.steam.forEach((puff, i) => {
      const life = calm ? (i + 0.5) / this.steam.length : (this.clock * 0.16 + i / this.steam.length) % 1;
      const turn = i * 2.4 + life * 1.8;
      puff.position.set(Math.cos(turn) * 0.42 * (0.3 + life), Math.sin(turn) * 0.42 * (0.3 + life), 0.95 + life * 2);
      puff.scale.set(0.35 + life * 1.5, 0.3 + life * 0.8, 1);
      puff.rotation.z = turn;
      puff.material.opacity = Math.sin(life * Math.PI) * 0.09;
    });
    this.settled = true;
  }

  private where(berth: Berth, room: Box, tall: boolean): Vec {
    if (tall) return { x: berth.tall ?? berth.along, y: berth.side > 0 ? room.top + berth.out : room.bottom - berth.out };
    return { x: berth.side > 0 ? room.right + berth.out : room.left - berth.out, y: berth.along };
  }

  private moveTool(dt: number): void {
    const { group, patch } = this.tool;
    group.position.copy(this.toolHome);
    patch.visible = this.pressing === null;
    const press = this.pressing;
    if (!press) return;
    press.clock += dt;
    if (press.clock >= PRESS.home || this.kit.reducedMotion) { this.pressing = null; patch.visible = true; return; }
    const t = press.clock;
    const gone = t < PRESS.up ? smooth(t / (PRESS.down * 0.72)) : 1 - smooth((t - PRESS.up - 0.08) / (PRESS.home - PRESS.up - 0.08));
    const high = 2.1;
    const z = t < PRESS.down ? (t < PRESS.down * 0.62 ? smooth(t / (PRESS.down * 0.62)) * high : high * (1 - ((t - PRESS.down * 0.62) / (PRESS.down * 0.38)) ** 2))
      : t < PRESS.up ? 0 : Math.sin(Math.PI * Math.min(1, ((t - PRESS.up) / (PRESS.home - PRESS.up)) * 0.92 + 0.08)) * high * 0.8;
    group.position.x += (press.at.x - this.toolHome.x) * gone;
    group.position.y += (press.at.y - this.toolHome.y) * gone;
    group.position.z = DESK + press.height * gone + Math.max(0, z);
  }

  private moveMoth(dt: number, goal: Vec, near: number): void {
    const { group, wings } = this.moth;
    this.restless -= dt;
    if (this.restless <= 0) this.startle();
    let spread = 0.12 + Math.max(0, Math.sin(this.clock * 0.9)) ** 12 * 0.9;
    if (this.flight < 1) {
      this.flight = Math.min(1, this.flight + dt / 1.5);
      const k = smooth(this.flight);
      this.mothTo.set(goal.x, goal.y, DESK);
      group.position.lerpVectors(this.mothFrom, this.mothTo, k);
      group.position.z += Math.sin(Math.PI * k) * 2.2;
      const weave = Math.sin(this.flight * 17) * 0.3 * Math.sin(Math.PI * k);
      group.position.x += weave;
      group.position.y += Math.cos(this.flight * 13) * 0.3 * Math.sin(Math.PI * k);
      const way = Math.atan2(this.mothTo.y - this.mothFrom.y, this.mothTo.x - this.mothFrom.x) - Math.PI / 2;
      group.rotation.z = way + weave * 2;
      spread = 0.5 + Math.sin(this.clock * 46) * 0.85;
    } else {
      group.position.set(group.position.x + (goal.x - group.position.x) * near, group.position.y + (goal.y - group.position.y) * near, DESK);
      const turn = PERCHES[this.perch].turn;
      group.rotation.z += (turn - group.rotation.z) * Math.min(1, dt * 3);
    }
    if (this.kit.reducedMotion) spread = 0.15;
    wings[0].rotation.y = -spread;
    wings[1].rotation.y = spread;
  }
}

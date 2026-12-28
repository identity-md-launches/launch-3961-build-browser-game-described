// The things on the desk, built from simple turned and cut shapes: a cup of tea,
// a steel rule, a bone folder, a pencil, an ink bottle and the stamp itself.
// Each stands on z = 0 and carries the dark patch it leaves on the desk.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Kit } from '../platform/kit/types';
import { PALETTE } from './palette';
import { grainTextures, ruleTexture, sealTexture, softTexture, wingTexture, type Surface } from './textures';

export class PropMaker {
  private readonly dark: THREE.MeshBasicMaterial;
  private readonly brass: THREE.MeshStandardMaterial;
  private readonly soft: THREE.Texture;

  constructor(private readonly kit: Kit, private readonly environment: THREE.Texture) {
    this.soft = softTexture(kit, 0.45);
    this.dark = new THREE.MeshBasicMaterial({ map: this.soft, color: 0x000000, transparent: true, opacity: 0.55, depthWrite: false });
    this.brass = this.surface(grainTextures(kit, PALETTE.brass, 31, 120, 0.12), 0.46, 0.85);
  }

  private surface(look: Surface, roughness: number, metalness = 0): THREE.MeshStandardMaterial {
    const material = new THREE.MeshStandardMaterial({ map: look.map, bumpMap: look.bumpMap, bumpScale: 0.5, roughness, metalness });
    // Metal is only its reflections, so it takes more of the room than the paper does.
    if (metalness > 0.5) { material.envMap = this.environment; material.envMapIntensity = 0.85; }
    return material;
  }

  private solid(geometry: THREE.BufferGeometry, material: THREE.Material): THREE.Mesh {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  /** A shape turned on a lathe, standing up from the desk. Points are [radius, height]. */
  private turned(points: ReadonlyArray<readonly [number, number]>, material: THREE.Material): THREE.Mesh {
    const mesh = this.solid(new THREE.LatheGeometry(points.map(([r, z]) => new THREE.Vector2(r, z)), 48), material);
    mesh.rotation.x = Math.PI / 2;
    return mesh;
  }

  private patch(wide: number, tall: number): THREE.Mesh {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(wide * 1.35, tall * 1.35), this.dark);
    mesh.position.set(0.05, -0.07, 0.004);
    return mesh;
  }

  cup(): { group: THREE.Group; steam: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>[] } {
    const group = new THREE.Group();
    const glaze = this.surface(grainTextures(this.kit, PALETTE.glaze, 47, 3, 0.35), 0.36);
    glaze.side = THREE.DoubleSide;
    const saucer = this.turned([[0, 0.03], [0.5, 0.03], [0.62, 0.05], [1, 0.17], [1.04, 0.2], [1, 0.21], [0.6, 0.1], [0, 0.09]], glaze);
    const cup = this.turned([[0, 0.1], [0.38, 0.1], [0.42, 0.16], [0.58, 0.4], [0.68, 0.8], [0.7, 0.96], [0.67, 0.98], [0.64, 0.94], [0.6, 0.76], [0.5, 0.4], [0, 0.3]], glaze);
    const handle = this.solid(new THREE.TorusGeometry(0.24, 0.065, 12, 28), glaze);
    handle.rotation.x = Math.PI / 2;
    handle.position.set(0.83, 0, 0.6);
    const tea = this.solid(new THREE.CircleGeometry(0.635, 48), this.surface(grainTextures(this.kit, PALETTE.tea, 12, 30, 0.08), 0.34));
    tea.castShadow = false;
    tea.position.z = 0.84;
    const steam: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>[] = [];
    for (let i = 0; i < 6; i += 1) {
      const puff = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.soft, color: PALETTE.sky, transparent: true, opacity: 0, depthWrite: false, fog: false }));
      puff.renderOrder = 40;
      steam.push(puff);
      group.add(puff);
    }
    group.add(this.patch(2.3, 2.3), saucer, cup, handle, tea);
    return { group, steam };
  }

  rule(): THREE.Group {
    const group = new THREE.Group();
    const steel = this.surface({ map: ruleTexture(this.kit), bumpMap: grainTextures(this.kit, PALETTE.steel, 3, 160, 0.2).bumpMap }, 0.62, 0.45);
    steel.color.set(PALETTE.steel).multiplyScalar(0.8);
    group.add(this.patch(5.3, 0.7), this.solid(new RoundedBoxGeometry(5, 0.56, 0.06, 2, 0.02).translate(0, 0, 0.04), steel));
    return group;
  }

  /** The tool that presses a fold flat. */
  folder(): THREE.Group {
    const group = new THREE.Group();
    const outline = new THREE.Shape();
    outline.moveTo(-1.45, -0.2);
    outline.lineTo(0.8, -0.24);
    outline.quadraticCurveTo(1.45, -0.2, 1.62, 0.02);
    outline.quadraticCurveTo(1.35, 0.22, 0.8, 0.24);
    outline.lineTo(-1.45, 0.2);
    outline.quadraticCurveTo(-1.68, 0, -1.45, -0.2);
    const bone = this.surface(grainTextures(this.kit, PALETTE.bone, 71, 40, 0.1), 0.38);
    bone.map?.repeat.set(0.4, 0.8);
    const blade = new THREE.ExtrudeGeometry(outline, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.05, bevelSegments: 4, curveSegments: 14 });
    group.add(this.patch(3.4, 0.7), this.solid(blade.translate(0, 0, 0.05), bone));
    return group;
  }

  pencil(): THREE.Group {
    const group = new THREE.Group();
    const along = (geometry: THREE.BufferGeometry, x: number) => geometry.rotateZ(-Math.PI / 2).translate(x, 0, 0.13);
    const paint = this.surface(grainTextures(this.kit, PALETTE.pencil, 9, 60, 0.12), 0.35);
    const wood = this.surface(grainTextures(this.kit, PALETTE.bone, 15, 50, 0.2), 0.8);
    const lead = this.surface(grainTextures(this.kit, PALETTE.ink, 16, 6, 0.2), 0.5);
    const body = along(new THREE.CylinderGeometry(0.13, 0.13, 3.1, 6), 0);
    group.add(
      this.patch(4.2, 0.4),
      this.solid(body.toNonIndexed(), paint),
      this.solid(along(new THREE.CylinderGeometry(0.035, 0.13, 0.42, 24), 1.76), wood),
      this.solid(along(new THREE.CylinderGeometry(0.004, 0.035, 0.12, 16), 2.03), lead),
      this.solid(along(new THREE.CylinderGeometry(0.137, 0.137, 0.2, 24), -1.62), this.brass),
    );
    return group;
  }

  bottle(): THREE.Group {
    const group = new THREE.Group();
    const glass = this.surface(grainTextures(this.kit, PALETTE.bottle, 21, 4, 0.12), 0.3);
    glass.envMap = this.environment;
    glass.envMapIntensity = 0.8;
    const body = this.solid(new RoundedBoxGeometry(1.15, 1.15, 0.7, 5, 0.18).translate(0, 0, 0.36), glass);
    const neck = this.turned([[0.36, 0.68], [0.38, 0.8], [0.34, 0.84]], glass);
    const lid = this.turned([[0.38, 0.76], [0.4, 0.78], [0.4, 0.94], [0.39, 0.98], [0.3, 1.02], [0, 1.02]], this.brass);
    const knob = this.turned([[0.13, 1], [0.13, 1.06], [0.1, 1.11], [0, 1.12]], this.brass);
    group.add(this.patch(1.35, 1.35), body, neck, lid, knob);
    return group;
  }

  /** The stamp: a rubber face, a brass collar and a turned wooden handle. */
  stamp(): { group: THREE.Group; patch: THREE.Mesh } {
    const group = new THREE.Group();
    const wood = this.surface(grainTextures(this.kit, PALETTE.handle, 88, 70, 0.3), 0.32);
    const patch = this.patch(1.6, 1.6);
    group.add(
      patch,
      this.turned([[0, 0.02], [0.7, 0.02], [0.72, 0.05], [0.72, 0.16], [0.68, 0.2], [0, 0.2]], this.surface(grainTextures(this.kit, PALETTE.bottle, 90, 8, 0.2), 0.85)),
      this.turned([[0.7, 0.2], [0.74, 0.22], [0.74, 0.36], [0.7, 0.39], [0.3, 0.42]], this.brass),
      this.turned([[0.5, 0.4], [0.46, 0.5], [0.26, 0.72], [0.22, 0.95], [0.28, 1.15], [0.43, 1.35], [0.46, 1.55], [0.38, 1.76], [0.2, 1.88], [0, 1.91]], wood),
    );
    return { group, patch };
  }

  /** The sheets already stamped, folded small and piled up. `show` says how many. */
  pile(most: number): { group: THREE.Group; show: (count: number) => void } {
    const group = new THREE.Group();
    const paper = this.surface(grainTextures(this.kit, PALETTE.paperFront, 34, 14, 0.1), 0.86);
    const tray = this.surface(grainTextures(this.kit, PALETTE.woodLight, 52, 90, 0.25), 0.55);
    const notes = new THREE.InstancedMesh(new RoundedBoxGeometry(0.98, 0.98, 0.05, 2, 0.02), paper, most);
    const seals = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshStandardMaterial({ map: sealTexture(this.kit), transparent: true, roughness: 0.6, depthWrite: false }), most);
    notes.castShadow = true;
    notes.receiveShadow = true;
    seals.receiveShadow = true;
    const at = new THREE.Object3D();
    const tint = new THREE.Color();
    for (let i = 0; i < most; i += 1) {
      at.rotation.z = Math.sin(i * 12.9) * 0.22;
      at.position.set(Math.sin(i * 7.1) * 0.05, Math.cos(i * 5.3) * 0.05, 0.13 + i * 0.056);
      at.updateMatrix();
      notes.setMatrixAt(i, at.matrix);
      notes.setColorAt(i, tint.set(i % 3 === 1 ? PALETTE.sky : PALETTE.pointer));
      at.position.z += 0.028;
      at.updateMatrix();
      seals.setMatrixAt(i, at.matrix);
    }
    const floor = this.solid(new RoundedBoxGeometry(1.5, 1.5, 0.06, 2, 0.03).translate(0, 0, 0.05), tray);
    group.add(this.patch(1.7, 1.7), floor, notes, seals);
    for (const [x, y, w, h] of [[0, 0.72, 1.5, 0.08], [0, -0.72, 1.5, 0.08], [0.72, 0, 0.08, 1.5], [-0.72, 0, 0.08, 1.5]]) {
      group.add(this.solid(new RoundedBoxGeometry(w, h, 0.24, 2, 0.03).translate(x, y, 0.13), tray));
    }
    const show = (count: number) => { notes.count = count; seals.count = count; notes.visible = count > 0; seals.visible = count > 0; };
    show(0);
    return { group, show };
  }

  moth(): { group: THREE.Group; wings: [THREE.Group, THREE.Group] } {
    const group = new THREE.Group();
    const outline = new THREE.Shape();
    outline.moveTo(0, 0.05);
    outline.quadraticCurveTo(0.2, 0.34, 0.5, 0.3);
    outline.quadraticCurveTo(0.52, 0.05, 0.32, -0.02);
    outline.quadraticCurveTo(0.42, -0.24, 0.22, -0.3);
    outline.quadraticCurveTo(0.05, -0.28, 0, -0.08);
    const cut = new THREE.ShapeGeometry(outline, 10);
    const places = cut.getAttribute('position');
    const uv = cut.getAttribute('uv');
    for (let i = 0; i < places.count; i += 1) uv.setXY(i, places.getX(i) / 0.52, places.getY(i) / 0.68 + 0.5);
    const map = wingTexture(this.kit);
    const powder = new THREE.MeshStandardMaterial({ map, bumpMap: map, bumpScale: 0.4, roughness: 0.95, side: THREE.DoubleSide });
    const wing = (mirror: number) => {
      const hinge = new THREE.Group();
      const mesh = this.solid(cut, powder);
      mesh.scale.x = mirror;
      hinge.position.z = 0.09;
      hinge.add(mesh);
      group.add(hinge);
      return hinge;
    };
    const wings: [THREE.Group, THREE.Group] = [wing(1), wing(-1)];
    const fur = this.surface(grainTextures(this.kit, PALETTE.handle, 63, 5, 0.4), 1);
    const body = this.solid(new THREE.CapsuleGeometry(0.045, 0.26, 6, 12), fur);
    body.position.z = 0.09;
    group.add(body);
    return { group, wings };
  }
}

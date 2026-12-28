// The room round the desk, seen only as a reflection: a lamp, a rainy window and
// a pale ceiling, built from a few glowing panels and baked into one environment.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { PALETTE } from './palette';

export function roomEnvironment(kit: Kit): THREE.Texture {
  const room = new THREE.Scene();
  const parts: Array<THREE.Mesh<THREE.BoxGeometry, THREE.MeshBasicMaterial>> = [];
  const panel = (colour: string, strength: number, size: [number, number, number], at: [number, number, number], side: THREE.Side = THREE.FrontSide) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), new THREE.MeshBasicMaterial({ color: new THREE.Color(colour).multiplyScalar(strength), side }));
    mesh.position.set(...at);
    room.add(mesh);
    parts.push(mesh);
  };
  panel(PALETTE.wood, 0.45, [24, 24, 24], [0, 0, 6], THREE.BackSide);
  panel(PALETTE.sky, 0.55, [16, 16, 0.2], [0, 0, 14]);
  panel(PALETTE.lamp, 14, [3, 3, 0.4], [-4, 5, 10]);
  // The window has two sashes, so gloss shows a barred light.
  for (const y of [-2.6, 2.6]) for (const z of [4, 8.6]) panel(PALETTE.window, 5, [0.2, 4.6, 4], [11, y, z]);
  const maker = new THREE.PMREMGenerator(kit.renderer);
  const baked = maker.fromScene(room).texture;
  maker.dispose();
  for (const mesh of parts) { mesh.geometry.dispose(); mesh.material.dispose(); }
  return baked;
}

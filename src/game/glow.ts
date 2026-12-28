// The last step of a frame: light spills from whatever is brighter than the
// paper. At low quality the scene is drawn straight to the view instead.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Kit } from '../platform/kit/types';

/**
 * Holds every pixel to a sane brightness before the glow is taken from it. One glint
 * seen edge on can come out thousands of times too bright, and would light the whole view:
 * such a pixel takes the colour of the darkest one beside it.
 */
const TAME = {
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 vAt; void main() { vAt = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse;
    varying vec2 vAt;
    const float MOST = 16.0;
    float held(float n) { return n > 0.0 ? min(n, MOST) : (n <= 0.0 ? 0.0 : MOST); }
    vec3 at(vec2 off) {
      vec4 c = texture2D(tDiffuse, vAt + off);
      return vec3(held(c.r), held(c.g), held(c.b));
    }
    void main() {
      vec3 c = at(vec2(0.0));
      if (max(c.r, max(c.g, c.b)) >= MOST) {
        vec2 px = 2.0 / vec2(textureSize(tDiffuse, 0));
        c = min(min(at(vec2(px.x, 0.0)), at(vec2(-px.x, 0.0))), min(at(vec2(0.0, px.y)), at(vec2(0.0, -px.y))));
      }
      gl_FragColor = vec4(min(c, vec3(6.0)), 1.0);
    }`,
};

export class Glow {
  private composer: EffectComposer | null = null;
  private bloom: UnrealBloomPass | null = null;
  private readonly size = new THREE.Vector2();
  private readonly now = new THREE.Vector2();
  private made: Kit['quality'] = 'low';

  constructor(private readonly kit: Kit, private readonly scene: THREE.Scene, private readonly camera: THREE.PerspectiveCamera) {}

  render(renderer: THREE.WebGLRenderer): void {
    const { quality } = this.kit;
    if (quality !== this.made) this.drop();
    if (quality === 'low') { renderer.render(this.scene, this.camera); return; }
    renderer.getDrawingBufferSize(this.now);
    const composer = this.composer ?? this.make(renderer, quality);
    if (!this.now.equals(this.size)) {
      this.size.copy(this.now);
      composer.setSize(this.size.x, this.size.y);
      if (quality === 'medium') this.bloom?.setSize(this.size.x / 2, this.size.y / 2);
    }
    composer.render();
  }

  private make(renderer: THREE.WebGLRenderer, quality: Kit['quality']): EffectComposer {
    const target = new THREE.WebGLRenderTarget(this.now.x, this.now.y, { type: THREE.HalfFloatType, samples: quality === 'high' ? 4 : 2 });
    const composer = new EffectComposer(renderer, target);
    this.bloom = new UnrealBloomPass(this.now.clone(), 0.32, 0.5, 1.3);
    composer.addPass(new RenderPass(this.scene, this.camera));
    composer.addPass(new ShaderPass(TAME));
    composer.addPass(this.bloom);
    composer.addPass(new OutputPass());
    this.composer = composer;
    this.made = quality;
    this.size.set(0, 0);
    return composer;
  }

  private drop(): void {
    this.bloom?.dispose();
    this.composer?.dispose();
    this.composer = null;
    this.bloom = null;
    this.made = this.kit.quality;
  }
}

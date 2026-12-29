import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { TECH_SPHERES, type TechSphereItem } from '../data/portfolio';

type FilterCategory = 'all' | 'web' | 'video' | 'ai';

const FILTERS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All Tools' },
  { id: 'web', label: 'Web Dev' },
  { id: 'video', label: 'Video & Design' },
  { id: 'ai', label: 'AI Tools' },
];

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createSphereLabelTexture(
  item: TechSphereItem,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Rich ceramic dark-slate base with subtle accent rim gradient
  const bg = ctx.createLinearGradient(0, 0, 512, 256);
  bg.addColorStop(0, '#1e1b26');
  bg.addColorStop(0.5, '#121018');
  bg.addColorStop(1, '#1a1722');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 256);

  // Accent band lines
  ctx.fillStyle = item.accent;
  ctx.globalAlpha = 0.25;
  ctx.fillRect(0, 0, 512, 16);
  ctx.fillRect(0, 240, 512, 16);
  ctx.globalAlpha = 1;

  // Stamp logo on both front & back longitudes so it reads while tumbling
  [128, 384].forEach((cx) => {
    ctx.strokeStyle = item.accent;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, 128, 56, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#eae5ec';
    ctx.font = 'bold 34px Outfit, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(item.shortLabel, cx, 122);

    ctx.fillStyle = item.accent;
    ctx.font = '500 14px monospace';
    ctx.fillText(item.label.slice(0, 12).toUpperCase(), cx, 158);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

const _delta = new THREE.Vector3();
const _pointerWorld = new THREE.Vector3();
const _plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);

export function TechStack3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [selected, setSelected] = useState<TechSphereItem>(TECH_SPHERES[3]); // React default
  const filterRef = useRef<FilterCategory>(filter);

  useEffect(() => {
    filterRef.current = filter;
  }, [filter]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 320);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
    camera.position.set(0, 0, 11.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Lighting
    scene.add(new THREE.HemisphereLight(0x9ff6e9, 0x16121f, 0.85));
    const key = new THREE.DirectionalLight(0xffffff, 1.9);
    key.position.set(6, 7, 8);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x5eead4, 1.6);
    rim.position.set(-7, -4, 5);
    scene.add(rim);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const sharedGeo = new THREE.SphereGeometry(0.76, 32, 32);

    interface Body {
      item: TechSphereItem;
      mesh: THREE.Mesh;
      tex: THREE.CanvasTexture;
      mat: THREE.MeshPhysicalMaterial;
      vel: THREE.Vector3;
      radius: number;
      baseY: number;
    }

    const bodies: Body[] = TECH_SPHERES.map((item, idx) => {
      const tex = createSphereLabelTexture(item, maxAniso);
      const mat = new THREE.MeshPhysicalMaterial({
        map: tex,
        roughness: 0.22,
        metalness: 0.18,
        clearcoat: 0.85,
        clearcoatRoughness: 0.14,
      });
      const mesh = new THREE.Mesh(sharedGeo, mat);

      // Clean spiral initial distribution
      const angle = (idx / TECH_SPHERES.length) * Math.PI * 2;
      const ring = idx % 2 === 0 ? 3.2 : 1.7;
      mesh.position.set(
        Math.cos(angle) * ring * 1.15,
        Math.sin(angle) * ring * 0.68,
        ((idx % 3) - 1) * 1.15
      );
      mesh.rotation.set(Math.random() * 0.6, Math.random() * Math.PI, 0);
      mesh.userData.item = item;
      scene.add(mesh);

      return {
        item,
        mesh,
        tex,
        mat,
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 0.4,
          (Math.random() - 0.5) * 0.4,
          0
        ),
        radius: 0.78,
        baseY: mesh.position.y,
      };
    });

    const raycaster = new THREE.Raycaster();
    const mouseNdc = new THREE.Vector2(-10, -10);
    let pointerActive = false;
    let hoveredMesh: THREE.Mesh | null = null;

    const updateMouse = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouseNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerActive = true;
    };

    const onPointerLeave = () => {
      pointerActive = false;
      hoveredMesh = null;
      renderer.domElement.style.cursor = 'grab';
    };

    const onClick = (e: PointerEvent) => {
      updateMouse(e);
      raycaster.setFromCamera(mouseNdc, camera);
      const hits = raycaster.intersectObjects(
        bodies.map((b) => b.mesh),
        false
      );
      if (hits.length > 0) {
        const picked = hits[0].object.userData.item as TechSphereItem;
        setSelected(picked);
        // Gentle impulse bump on click
        const found = bodies.find((b) => b.item.id === picked.id);
        if (found) {
          found.vel.x += (Math.random() - 0.5) * 2.4;
          found.vel.y += 1.6;
        }
      }
    };

    renderer.domElement.addEventListener('pointermove', updateMouse, { passive: true });
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('click', onClick);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 280);
      const h = Math.max(container.clientHeight, 300);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    let lastRaycast = 0;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.045);
      const elapsed = clock.getElapsedTime();
      const activeFilter = filterRef.current;

      // Pointer repulsion position on Z=0 plane
      if (pointerActive) {
        raycaster.setFromCamera(mouseNdc, camera);
        raycaster.ray.intersectPlane(_plane, _pointerWorld);

        const now = performance.now();
        if (now - lastRaycast > 60) {
          lastRaycast = now;
          const hits = raycaster.intersectObjects(
            bodies.map((b) => b.mesh),
            false
          );
          if (hits.length > 0) {
            hoveredMesh = hits[0].object as THREE.Mesh;
            renderer.domElement.style.cursor = 'pointer';
          } else {
            hoveredMesh = null;
            renderer.domElement.style.cursor = 'grab';
          }
        }
      }

      // Soft gravity-well + collision resolution
      for (let i = 0; i < bodies.length; i++) {
        const a = bodies[i];
        const matches = activeFilter === 'all' || a.item.category === activeFilter;

        // Pull toward center ellipse
        a.vel.x += -a.mesh.position.x * 0.42 * dt;
        a.vel.y += -a.mesh.position.y * 0.58 * dt;
        a.vel.z += -a.mesh.position.z * 0.55 * dt;

        // Pointer gentle push
        if (pointerActive) {
          _delta.copy(a.mesh.position).sub(_pointerWorld);
          const dist = _delta.length();
          if (dist < 2.3 && dist > 0.001) {
            _delta.normalize().multiplyScalar((2.3 - dist) * 3.2 * dt);
            a.vel.add(_delta);
          }
        }

        // Pairwise repulsion to prevent overlap
        for (let j = i + 1; j < bodies.length; j++) {
          const b = bodies[j];
          _delta.copy(a.mesh.position).sub(b.mesh.position);
          const dist = _delta.length();
          const minDist = a.radius + b.radius + 0.14;
          if (dist < minDist && dist > 0.001) {
            const force = (minDist - dist) * 6.5 * dt;
            _delta.normalize().multiplyScalar(force);
            a.vel.add(_delta);
            b.vel.sub(_delta);
          }
        }

        // Damping
        const damp = Math.exp(-2.1 * dt);
        a.vel.multiplyScalar(damp);
        a.mesh.position.addScaledVector(a.vel, dt);

        // Gentle tumbling
        a.mesh.rotation.y += dt * (0.28 + (i % 3) * 0.08);
        a.mesh.rotation.x += Math.sin(elapsed * 0.4 + i) * dt * 0.12;

        // Scale highlight for active filter / hover
        const targetScale =
          hoveredMesh === a.mesh ? 1.18 : matches ? 1.0 : 0.62;
        const nextScale = THREE.MathUtils.damp(a.mesh.scale.x, targetScale, 6, dt);
        a.mesh.scale.setScalar(nextScale);

        a.mat.emissive.set(hoveredMesh === a.mesh ? a.item.accent : '#000000');
        a.mat.emissiveIntensity = hoveredMesh === a.mesh ? 0.18 : 0;
      }

      renderer.render(scene, camera);
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointermove', updateMouse);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('click', onClick);
      sharedGeo.dispose();
      bodies.forEach((b) => {
        b.tex.dispose();
        b.mat.dispose();
      });
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section id="skills" className="relative border-b border-[#26222e] py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-col items-center text-center">
          <p className="font-mono text-xs tracking-widest uppercase text-[#5eead4]">
            My Techstack
          </p>
          <h2 className="mt-2 text-balance font-display text-4xl font-semibold text-[#eae5ec] lg:text-5xl">
            Tools I work with daily
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#a7a0ae]">
            Move your cursor through the 3D sphere cluster or click any sphere to inspect how I use each development, video editing, and AI tool.
          </p>

          {/* Clean category filter buttons */}
          <div
            role="tablist"
            aria-label="Filter tech stack spheres"
            className="mt-7 inline-flex flex-wrap items-center justify-center gap-1 rounded-xl border border-[#26222e] bg-[#121016] p-1"
          >
            {FILTERS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                  filter === tab.id
                    ? 'bg-[#5eead4] text-[#0b080c]'
                    : 'text-[#a7a0ae] hover:text-[#eae5ec]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Isolated 3D WebGL Sphere Arena */}
        <div className="relative mt-8 h-[420px] w-full overflow-hidden rounded-2xl border border-[#26222e] bg-[#0e0b12] sm:h-[460px]">
          <div
            ref={mountRef}
            aria-label="Interactive 3D floating tech stack spheres"
            className="h-full w-full"
          />

          {/* Compact bottom readout dock — zero center viewport occlusion */}
          <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center px-4">
            <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-x-4 gap-y-1 rounded-xl border border-[#2d2838] bg-[#121016]/95 px-5 py-2.5 text-center">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full shrink-0"
                style={{ backgroundColor: selected.accent }}
                aria-hidden="true"
              />
              <span className="font-display text-sm font-semibold text-[#eae5ec]">
                {selected.label}
              </span>
              <span aria-hidden="true" className="text-[#524b60]">·</span>
              <span className="text-xs text-[#a7a0ae]">{selected.detail}</span>
            </div>
          </div>
        </div>

        {/* Quick accessible index row beneath 3D canvas */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#766f7d]">
          {TECH_SPHERES.filter(
            (t) => filter === 'all' || t.category === filter
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className={`transition-colors ${
                selected.id === item.id
                  ? 'text-[#5eead4] font-medium'
                  : 'hover:text-[#eae5ec]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

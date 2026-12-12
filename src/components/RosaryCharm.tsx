'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

interface RosaryCharmProps {
  /** True once floating glass Navbar has slid into view; false when hanging from top edge at start. */
  docked: boolean;
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function buildStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  // Deep obsidian studio chamber gives cast silver high-contrast dark chrome contours on white pages
  envScene.background = new THREE.Color(0x08090d);

  const addPanel = (color: number, intensity: number, pos: [number, number, number], size: [number, number]) => {
    const geo = new THREE.PlaneGeometry(size[0], size[1]);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.lookAt(0, 0, 0);
    envScene.add(mesh);
  };

  addPanel(0xffffff, 3.4, [-3.8, 4.2, 4.2], [4.2, 4.5]);
  addPanel(0xdbe7ff, 2.6, [4.6, 2.2, 3.2], [3.6, 5.2]);
  addPanel(0xf3f5f8, 1.9, [0, -5.0, 3.8], [5.2, 2.6]);
  addPanel(0xd8e0ec, 2.5, [0, 3.2, -5.0], [5.5, 4.5]);
  // Dark negative-fill cards on left/right grazing angles so silver edges never wash out into white
  addPanel(0x050608, 1.0, [-4.8, -0.5, 1.2], [3.5, 6.0]);
  addPanel(0x050608, 1.0, [4.8, -0.5, 1.2], [3.5, 6.0]);

  const rt = pmrem.fromScene(envScene, 0.035);
  envScene.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    if (mesh.material) (mesh.material as THREE.Material).dispose();
  });
  pmrem.dispose();
  return rt;
}

export default function RosaryCharm({ docked }: RosaryCharmProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const hitRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 296;

    const scene = new THREE.Scene();
    // Framed so y=0 top V-chain clasps sit cleanly below canvas top edge with wide horizontal swing room
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 20);
    camera.position.set(0, -1.18, 3.72);
    camera.lookAt(0, -1.18, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const envRT = buildStudioEnvironment(renderer);
    scene.environment = envRT.texture;

    const ambient = new THREE.AmbientLight(0xffffff, 0.72);
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.45);
    keyLight.position.set(-2.6, 3.2, 4.2);
    const rimLight = new THREE.DirectionalLight(0xd8e2ff, 2.15);
    rimLight.position.set(3.2, 1.6, -2.6);
    scene.add(ambient, keyLight, rimLight);

    const silverMats: THREE.MeshStandardMaterial[] = [];

    const applyThemeContrast = () => {
      const isDark =
        document.documentElement.getAttribute('data-theme') === 'dark' ||
        document.documentElement.classList.contains('dark');
      renderer.toneMappingExposure = isDark ? 1.18 : 1.0;
      ambient.intensity = isDark ? 0.82 : 0.48;
      // Oxidized gunmetal-sterling tint in light mode keeps solid metallic body against #ffffff
      const silverHex = isDark ? 0xc6ccd8 : 0x8b92a1;
      for (const m of silverMats) {
        m.color.setHex(silverHex);
      }
    };
    const themeObs = new MutationObserver(applyThemeContrast);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });

    let upperPivot: THREE.Object3D | null = null;
    let dropPivot: THREE.Object3D | null = null;
    let disposed = false;

    const loader = new GLTFLoader();
    loader.load(
      '/assets/efek/rosary-cross.glb',
      (gltf) => {
        if (disposed) return;
        const root = gltf.scene;
        root.scale.setScalar(1.2);

        upperPivot = root.getObjectByName('Rosary_Upper') ?? null;
        dropPivot = root.getObjectByName('Rosary_Drop') ?? null;

        // Detach lower drop from upper V-chain so upper clasps stay pinned at y=0 without skewing the cross
        if (upperPivot) {
          upperPivot.matrixAutoUpdate = false;
        }
        if (dropPivot && dropPivot.parent !== root) {
          root.add(dropPivot);
          dropPivot.position.set(0, -0.62, 0);
        }

        // Enforce strictly opaque, thick cast-metal PBR materials (fixes back-face shimmer & broken glTF texCoord)
        root.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (!mesh.isMesh) return;
          if (mesh.geometry) {
            mesh.geometry.scale(1, 1, 1.72);
            mesh.geometry.computeVertexNormals();
          }
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          for (const m of mats) {
            const std = m as THREE.MeshStandardMaterial;
            std.transparent = false;
            std.opacity = 1;
            std.alphaTest = 0;
            std.depthWrite = true;
            std.depthTest = true;
            std.side = THREE.FrontSide;
            std.metalnessMap = null;
            std.roughnessMap = null;

            if (std.name === 'Rosary_Silver') {
              std.metalness = 0.88;
              std.roughness = 0.22;
              std.envMapIntensity = 1.35;
              silverMats.push(std);
            } else if (std.name === 'Rosary_PewterDark') {
              std.color.setHex(0x23262f);
              std.metalness = 0.82;
              std.roughness = 0.35;
              std.envMapIntensity = 1.15;
            } else if (std.name === 'Rosary_Obsidian') {
              std.color.setHex(0x06070a);
              std.metalness = 0.16;
              std.roughness = 0.12;
              std.envMapIntensity = 1.45;
            }
            std.needsUpdate = true;
          }
        });

        scene.add(root);
        applyThemeContrast();
        renderer.render(scene, camera);
      },
      undefined,
      () => {
        // Silent fail if GLB unavailable
      }
    );

    // Pinned dual-clasp V-chain + coupled lower cross pendulum state
    let swayX = 0.015;
    let swayVelX = 0;
    let swayZ = 0;
    let swayVelZ = 0;
    let dropZ = 0.015;
    let dropVelZ = 0;
    let dropX = 0;
    let dropVelX = 0;
    let dropTwistY = 0;
    let dropTwistVel = 0;
    let lastScrollY = window.scrollY;
    let lastPointerX: number | null = null;
    let isDragging = false;
    let dragStartX = 0;
    let dragMoved = 0;
    let dragTargetSway = 0;

    const nudgePendulum = (dirX: number, twistBoost = 0) => {
      swayVelX = clamp(swayVelX + dirX * 1.15, -2.6, 2.6);
      dropVelZ = clamp(dropVelZ + dirX * 1.45, -3.2, 3.2);
      dropTwistVel = clamp(dropTwistVel + dirX * 1.1 + twistBoost, -3.4, 3.4);
    };

    const onScroll = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      swayVelZ = clamp(swayVelZ + dy * 0.0045, -1.4, 1.4);
      dropVelX = clamp(dropVelX - dy * 0.0055, -1.6, 1.6);
      swayVelX = clamp(swayVelX + Math.sin(window.scrollY * 0.02) * Math.min(0.55, Math.abs(dy) * 0.0024), -1.8, 1.8);
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragMoved = 0;
      dragTargetSway = swayX;
      lastPointerX = e.clientX;
      try {
        hitRef.current?.setPointerCapture(e.pointerId);
      } catch {
        // Ignore synthetic or inactive pointer capture errors
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const totalDx = e.clientX - dragStartX;
        const stepDx = lastPointerX !== null ? e.clientX - lastPointerX : 0;
        dragMoved = Math.max(dragMoved, Math.abs(totalDx));
        dragTargetSway = clamp(totalDx * 0.0042, -0.34, 0.34);
        dropTwistVel = clamp(dropTwistVel + stepDx * 0.022, -3.0, 3.0);
      } else if (lastPointerX !== null) {
        const dx = e.clientX - lastPointerX;
        nudgePendulum(clamp(dx * 0.026, -0.75, 0.75));
      }
      lastPointerX = e.clientX;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      try {
        if (hitRef.current?.hasPointerCapture(e.pointerId)) {
          hitRef.current.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore inactive pointer capture release
      }
      if (dragMoved < 6) {
        nudgePendulum(1.05, 2.2);
      }
    };

    const onPointerLeave = () => {
      if (!isDragging) {
        lastPointerX = null;
      }
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 296;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const hitEl = hitRef.current;
    hitEl?.addEventListener('pointerdown', onPointerDown);
    hitEl?.addEventListener('pointermove', onPointerMove);
    hitEl?.addEventListener('pointerup', onPointerUp);
    hitEl?.addEventListener('pointercancel', onPointerUp);
    hitEl?.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    const resizeObs = new ResizeObserver(onResize);
    resizeObs.observe(container);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lastTime = performance.now();
    let elapsed = 0;
    let rafId = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.04);
      lastTime = now;

      if (!reducedMotion) {
        elapsed += dt;
        const breezeX = Math.sin(elapsed * 1.15) * 0.022;
        const breezeDrop = Math.sin(elapsed * 1.15 - 0.45) * 0.028;
        const breezeTwist = Math.cos(elapsed * 0.85) * 0.06;

        if (isDragging) {
          const prevSway = swayX;
          swayX += (dragTargetSway - swayX) * 0.32;
          swayVelX = clamp((swayX - prevSway) / Math.max(dt, 0.008), -2.6, 2.6);
          const targetDropZ = swayX * 0.65 - swayVelX * 0.09;
          dropVelZ += ((targetDropZ - dropZ) * 36.0 - dropVelZ * 3.6) * dt;
          dropZ = clamp(dropZ + dropVelZ * dt, -0.46, 0.46);
        } else {
          const prevVelX = swayVelX;
          swayVelX += ((breezeX - swayX) * 24.0 - swayVelX * 2.7) * dt;
          swayX = clamp(swayX + swayVelX * dt, -0.36, 0.36);
          const swayAcc = (swayVelX - prevVelX) / Math.max(dt, 0.008);

          dropVelZ += ((breezeDrop + swayX * 0.22 - dropZ) * 30.0 - dropVelZ * 2.6 - swayAcc * 0.026) * dt;
          dropZ = clamp(dropZ + dropVelZ * dt, -0.46, 0.46);
        }

        swayVelZ += ((0 - swayZ) * 26.0 - swayVelZ * 3.4) * dt;
        swayZ = clamp(swayZ + swayVelZ * dt, -0.22, 0.22);

        dropVelX += ((-swayZ * 0.35 - dropX) * 28.0 - dropVelX * 3.2) * dt;
        dropX = clamp(dropX + dropVelX * dt, -0.24, 0.24);

        // Bounded chain-torsion twist (±25° max) so cross gleams in 3D without turning paper-thin edge-on
        dropTwistVel += ((breezeTwist - dropTwistY) * 20.0 - dropTwistVel * 2.9) * dt;
        dropTwistY = clamp(dropTwistY + dropTwistVel * dt, -0.44, 0.44);
        if (Math.abs(dropTwistY) >= 0.435) {
          dropTwistVel *= -0.35;
        }
      }

      const liftY = Math.sqrt(Math.max(0.88, 1 - 0.42 * (swayX * swayX + swayZ * swayZ)));
      if (upperPivot) {
        // Shear V-chain around y=0 so both top clasps stay 100% locked onto the bottom of the Navbar
        upperPivot.matrix.set(
          1, -swayX, 0, 0,
          0,  liftY, 0, 0,
          0, -swayZ, 1, 0,
          0,      0, 0, 1
        );
        upperPivot.matrixWorldNeedsUpdate = true;
      }
      if (dropPivot) {
        dropPivot.position.set(0.62 * swayX, -0.62 * liftY, 0.62 * swayZ);
        dropPivot.rotation.set(dropX, dropTwistY, dropZ);
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      hitEl?.removeEventListener('pointerdown', onPointerDown);
      hitEl?.removeEventListener('pointermove', onPointerMove);
      hitEl?.removeEventListener('pointerup', onPointerUp);
      hitEl?.removeEventListener('pointercancel', onPointerUp);
      hitEl?.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      resizeObs.disconnect();
      themeObs.disconnect();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        if (mesh.material) {
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mats.forEach((m) => m.dispose());
        }
      });
      envRT.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      aria-hidden={!docked}
      className={`pointer-events-none fixed top-0 left-0 right-0 z-[49] px-3 sm:px-5 transition-[transform,opacity] duration-200 ease-out ${
        docked
          ? 'opacity-100 translate-y-[60px] sm:translate-y-[62px]'
          : 'opacity-0 -translate-y-6'
      }`}
    >
      <div className="max-w-5xl xl:max-w-6xl mx-auto relative">
        {/* Wide transparent canvas + crisp cast shadow so solid 3D metal physically separates from text behind it */}
        <div className="relative -ml-[78px] sm:-ml-[116px] w-[280px] h-[235px] sm:w-[380px] sm:h-[296px]">
          <div
            ref={mountRef}
            className="w-full h-full pointer-events-none select-none [filter:drop-shadow(0_1px_1px_rgba(0,0,0,0.62))_drop-shadow(0_6px_9px_rgba(0,0,0,0.30))] dark:[filter:drop-shadow(0_1px_1.5px_rgba(0,0,0,0.92))_drop-shadow(0_8px_14px_rgba(0,0,0,0.68))]"
          />
          <button
            ref={hitRef}
            type="button"
            tabIndex={docked ? 0 : -1}
            aria-label="Ayunkan gantungan salib 3D"
            title="Geser atau klik untuk mengayun"
            className={`${
              docked ? 'pointer-events-auto' : 'pointer-events-none'
            } absolute top-0 left-1/2 -translate-x-1/2 w-[116px] sm:w-[144px] h-[88%] bg-transparent cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-1 focus-visible:ring-white/40 rounded-b-full touch-none`}
          />
        </div>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const VINE_PERIOD = 4.0;

function buildThornStudioEnv(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0b0c10);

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

  // Sharp high-contrast rim strips to match stark dark-chrome briar look
  addPanel(0xffffff, 4.0, [-5, 3, 4], [3, 8]);
  addPanel(0xe2e8f0, 3.8, [5, 2, 4], [3, 8]);
  addPanel(0xffffff, 3.2, [0, 6, -3], [8, 3]);
  addPanel(0xcbd5e1, 2.4, [0, -5, 3], [8, 3]);

  const rt = pmrem.fromScene(envScene, 0.03);
  envScene.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    if (mesh.material) (mesh.material as THREE.Material).dispose();
  });
  pmrem.dispose();
  return rt;
}

export default function SideThorns() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 30);
    camera.position.set(0, 0, 10);
    camera.lookAt(0, 0, 0);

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
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const envRT = buildThornStudioEnv(renderer);
    scene.environment = envRT.texture;

    const ambient = new THREE.AmbientLight(0xffffff, 0.45);
    const leftRim = new THREE.DirectionalLight(0xffffff, 2.6);
    leftRim.position.set(4, 3, 5);
    const rightRim = new THREE.DirectionalLight(0xdbeafe, 2.6);
    rightRim.position.set(-4, 2, 5);
    const backRim = new THREE.DirectionalLight(0xf1f5f9, 2.2);
    backRim.position.set(0, 4, -6);
    scene.add(ambient, leftRim, rightRim, backRim);

    const clonedMats: THREE.MeshStandardMaterial[] = [];

    const applyThemeContrast = () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const atDarkVortex = window.scrollY < window.innerHeight * 0.45;
      const darkBackdrop = isDark || atDarkVortex;

      renderer.toneMappingExposure = darkBackdrop ? 1.32 : 0.92;
      ambient.intensity = darkBackdrop ? 0.68 : 0.35;
      leftRim.intensity = darkBackdrop ? 3.2 : 2.1;
      rightRim.intensity = darkBackdrop ? 3.2 : 2.1;

      for (const m of clonedMats) {
        m.emissive.setHex(darkBackdrop ? 0x111319 : 0x000000);
        m.emissiveIntensity = darkBackdrop ? 0.35 : 0;
      }
    };

    const themeObs = new MutationObserver(applyThemeContrast);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const leftRail = new THREE.Group();
    const rightRail = new THREE.Group();
    scene.add(leftRail, rightRail);

    let vineScale = 0.92;
    let disposed = false;

    const layoutRails = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const aspect = w / Math.max(1, h);
      const halfH = 10 * Math.tan(THREE.MathUtils.degToRad(36 * 0.5));
      const halfW = halfH * aspect;

      vineScale = w < 640 ? 0.46 : w < 1024 ? 0.68 : 0.92;
      const inset = w < 640 ? 0.05 : w < 1024 ? 0.14 : 0.22;

      leftRail.scale.setScalar(vineScale);
      rightRail.scale.setScalar(vineScale);

      leftRail.position.x = -halfW + inset;
      rightRail.position.x = halfW - inset;
    };

    const loader = new GLTFLoader();
    loader.load(
      '/assets/efek/thorny-vine.glb',
      (gltf) => {
        if (disposed) return;

        const base = gltf.scene;
        base.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (mesh.isMesh && mesh.material) {
            const srcMat = mesh.material as THREE.MeshStandardMaterial;
            if (srcMat.clone) {
              const matClone = srcMat.clone();
              mesh.material = matClone;
              clonedMats.push(matClone);
            }
          }
        });

        // Stack 6 seamless periodic segments per rail so mobile & desktop edges never gap at any scroll offset
        for (const k of [-3, -2, -1, 0, 1, 2]) {
          const lSeg = base.clone();
          lSeg.position.y = k * VINE_PERIOD;
          leftRail.add(lSeg);

          const rSeg = base.clone();
          rSeg.position.y = k * VINE_PERIOD;
          rSeg.rotation.y = Math.PI;
          rightRail.add(rSeg);
        }

        layoutRails();
        applyThemeContrast();
        renderer.render(scene, camera);
      },
      undefined,
      () => {
        // Silent fail if GLB unavailable
      }
    );

    let targetMouseX = 0;
    let curMouseX = 0;
    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    };

    const onScroll = () => {
      applyThemeContrast();
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      layoutRails();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    const resizeObs = new ResizeObserver(onResize);
    resizeObs.observe(container);

    let isVisible = true;
    const visObs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0 }
    );
    visObs.observe(container);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clock = new THREE.Clock();
    let elapsed = 0;
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      if (!isVisible) return;

      if (!reducedMotion) {
        elapsed += dt;
        curMouseX += (targetMouseX - curMouseX) * 0.05;
      }

      const periodWorld = VINE_PERIOD * vineScale;
      const scrollShift = (window.scrollY * 0.0042) % Math.max(0.01, periodWorld);
      const rightShift = ((window.scrollY * 0.0042) + periodWorld * 0.42) % Math.max(0.01, periodWorld);

      leftRail.position.y = scrollShift;
      rightRail.position.y = rightShift;

      const sway = reducedMotion ? 0 : Math.sin(elapsed * 0.55) * 0.12;
      const scrollTwist = window.scrollY * 0.0014;
      leftRail.rotation.y = scrollTwist + sway + curMouseX * 0.16;
      rightRail.rotation.y = -scrollTwist - sway + curMouseX * 0.16;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      resizeObs.disconnect();
      visObs.disconnect();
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
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 z-[38] pointer-events-none select-none"
    />
  );
}

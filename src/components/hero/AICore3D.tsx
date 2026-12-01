import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { usePortfolio } from '../../contexts/PortfolioContext';

interface AICore3DProps {
  onCoreClick: () => void;
  clickCount: number;
}

const _dummy = new THREE.Object3D();

export const AICore3D: React.FC<AICore3DProps> = ({
  onCoreClick,
  clickCount,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const { theme, reducedMotion } = usePortfolio();
  const themeRef = useRef(theme);
  const reducedMotionRef = useRef(reducedMotion);
  const pointerRef = useRef({ x: 0, y: 0 });
  const pulseRef = useRef(0);
  const [webglFailed, setWebglFailed] = useState(false);

  themeRef.current = theme;
  reducedMotionRef.current = reducedMotion;

  useEffect(() => {
    if (clickCount > 0) {
      pulseRef.current = 1;
    }
  }, [clickCount]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL cleanly from GPU renderer string
    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        preserveDrawingBuffer: isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
    );
    renderer.shadowMap.enabled = false;

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 440;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Studio environment reflections for metallic/crystalline PBR fidelity
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 5.45);

    // Balanced warm/cool lighting rig
    const hemiLight = new THREE.HemisphereLight(0xa8e6ff, 0x071426, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 1.85);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x00c8ff, 4.2, 20);
    rimLight.position.set(-4, -2, 3.5);
    scene.add(rimLight);

    const energyLight = new THREE.PointLight(0x008cff, 3.6, 18);
    energyLight.position.set(3.5, 2.5, 2);
    scene.add(energyLight);

    // Composite Multi-Part Procedural AI Core (10 distinct parts)
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // 1. Inner radiant energy nucleus
    const nucleusGeo = new THREE.IcosahedronGeometry(0.62, 2);
    const nucleusMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00c8ff,
      emissiveIntensity: 1.6,
      roughness: 0.15,
      metalness: 0.2,
    });
    const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
    coreGroup.add(nucleus);

    // 2. Sculpted dark titanium crystalline containment shell
    const shellGeo = new THREE.IcosahedronGeometry(1.12, 1);
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: 0x09203d,
      metalness: 0.88,
      roughness: 0.22,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      wireframe: false,
      flatShading: true,
    });
    const shell = new THREE.Mesh(shellGeo, shellMat);
    coreGroup.add(shell);

    // 3. Outer precision wireframe geodesic lattice
    const latticeGeo = new THREE.IcosahedronGeometry(1.36, 1);
    const latticeMat = new THREE.MeshBasicMaterial({
      color: 0x00c8ff,
      wireframe: true,
      transparent: true,
      opacity: 0.48,
    });
    const lattice = new THREE.Mesh(latticeGeo, latticeMat);
    coreGroup.add(lattice);

    // 4-6. Three distinct tilted gyroscopic orbital rings with varied finishes
    const ringGeo1 = new THREE.TorusGeometry(1.88, 0.042, 16, 84);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x008cff,
      emissive: 0x0055aa,
      emissiveIntensity: 0.65,
      metalness: 0.9,
      roughness: 0.18,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI / 3, 0.3, 0);
    coreGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.22, 0.026, 14, 96);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00c8ff,
      emissiveIntensity: 0.85,
      metalness: 0.65,
      roughness: 0.3,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI / 3.4, -0.4, 0.5);
    coreGroup.add(ring2);

    const ringGeo3 = new THREE.TorusGeometry(2.52, 0.018, 12, 96);
    const ringMat3 = new THREE.MeshStandardMaterial({
      color: 0x91a7c5,
      metalness: 0.92,
      roughness: 0.25,
    });
    const ring3 = new THREE.Mesh(ringGeo3, ringMat3);
    ring3.rotation.set(Math.PI / 2.2, 0.65, -0.3);
    coreGroup.add(ring3);

    // 7. Polar stabilizer beacons (top & bottom lathe-like cones)
    const beaconGeo = new THREE.OctahedronGeometry(0.16, 0);
    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x008cff,
      emissiveIntensity: 1.1,
      metalness: 0.5,
      roughness: 0.2,
    });
    const topBeacon = new THREE.Mesh(beaconGeo, beaconMat);
    topBeacon.position.set(0, 1.65, 0);
    const bottomBeacon = new THREE.Mesh(beaconGeo, beaconMat);
    bottomBeacon.position.set(0, -1.65, 0);
    coreGroup.add(topBeacon, bottomBeacon);

    // 8. Instanced orbiting neural satellite nodes (28 satellites)
    const satCount = 28;
    const satGeo = new THREE.OctahedronGeometry(0.065, 0);
    const satMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x008cff,
      emissiveIntensity: 0.9,
      metalness: 0.4,
      roughness: 0.25,
    });
    const satellites = new THREE.InstancedMesh(satGeo, satMat, satCount);
    satellites.frustumCulled = false;
    const satOrbitData = Array.from({ length: satCount }, (_, i) => ({
      radius: 1.7 + (i % 5) * 0.24,
      speed: (0.28 + (i % 7) * 0.08) * (i % 2 === 0 ? 1 : -1),
      phase: (i / satCount) * Math.PI * 2,
      inclination: ((i % 6) - 2.5) * 0.35,
      scale: 0.75 + (i % 4) * 0.2,
    }));
    coreGroup.add(satellites);

    // 9. Neural filament connections radiating from core
    const linePositions = new Float32Array(satCount * 2 * 3);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x00c8ff,
      transparent: true,
      opacity: 0.24,
    });
    const neuralLines = new THREE.LineSegments(lineGeo, lineMat);
    coreGroup.add(neuralLines);

    // 10. Particle Universe field surrounding the core
    const particleCount = 160;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.6 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(pPositions, 3),
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0x00c8ff,
      size: 0.045,
      transparent: true,
      opacity: 0.72,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let lastWidth = width;
    let lastHeight = height;
    let frameId = 0;
    let disposed = false;

    const resizeObserver = new ResizeObserver((entries) => {
      if (disposed) return;
      for (const entry of entries) {
        const w = Math.round(Math.max(240, entry.contentRect.width));
        const h = Math.round(Math.max(240, entry.contentRect.height));
        if (w === lastWidth && h === lastHeight) continue;
        lastWidth = w;
        lastHeight = h;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        renderer.render(scene, camera);
      }
    });
    resizeObserver.observe(container);
    let lastTimeMs = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 90);
        return;
      }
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

    function updateScene(dt: number) {
      const isLight = themeRef.current === 'light';
      shellMat.color.setHex(isLight ? 0x0c3460 : 0x09203d);
      latticeMat.color.setHex(isLight ? 0x0072d6 : 0x00c8ff);
      particleMat.color.setHex(isLight ? 0x0072d6 : 0x00c8ff);
      lineMat.color.setHex(isLight ? 0x0072d6 : 0x00c8ff);

      const motionFactor = reducedMotionRef.current ? 0.08 : 1;
      elapsed += dt * motionFactor;

      // Decay click pulse smoothly
      if (pulseRef.current > 0.001) {
        pulseRef.current = THREE.MathUtils.damp(pulseRef.current, 0, 4, dt);
      }
      const pulseScale = 1 + pulseRef.current * 0.14;
      nucleus.scale.setScalar(pulseScale);
      nucleusMat.emissiveIntensity = 1.6 + pulseRef.current * 1.4;

      // Smooth mouse-responsive damping on core orientation
      const targetRotY = pointerRef.current.x * 0.55 + elapsed * 0.24;
      const targetRotX = -pointerRef.current.y * 0.35 + Math.sin(elapsed * 0.5) * 0.08;
      coreGroup.rotation.y = THREE.MathUtils.damp(
        coreGroup.rotation.y,
        targetRotY,
        4.2,
        dt,
      );
      coreGroup.rotation.x = THREE.MathUtils.damp(
        coreGroup.rotation.x,
        targetRotX,
        4.2,
        dt,
      );

      shell.rotation.y -= dt * 0.18 * motionFactor;
      lattice.rotation.y += dt * 0.26 * motionFactor;
      lattice.rotation.z += dt * 0.11 * motionFactor;

      ring1.rotation.z += dt * 0.38 * motionFactor;
      ring2.rotation.x -= dt * 0.31 * motionFactor;
      ring3.rotation.y += dt * 0.22 * motionFactor;

      particles.rotation.y = elapsed * 0.06;

      // Update orbiting instanced satellites & neural filaments
      const posAttr = lineGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < satCount; i++) {
        const d = satOrbitData[i];
        const angle = d.phase + elapsed * d.speed;
        const sx = Math.cos(angle) * d.radius;
        const sz = Math.sin(angle) * d.radius;
        const sy = Math.sin(angle * 1.5 + d.phase) * d.inclination * 1.4;

        _dummy.position.set(sx, sy, sz);
        _dummy.rotation.set(angle, angle * 0.7, 0);
        _dummy.scale.setScalar(d.scale);
        _dummy.updateMatrix();
        satellites.setMatrixAt(i, _dummy.matrix);

        // Connect every satellite back toward the inner shell surface
        const baseIdx = i * 6;
        linePositions[baseIdx] = sx * 0.45;
        linePositions[baseIdx + 1] = sy * 0.45;
        linePositions[baseIdx + 2] = sz * 0.45;
        linePositions[baseIdx + 3] = sx;
        linePositions[baseIdx + 4] = sy;
        linePositions[baseIdx + 5] = sz;
      }
      satellites.instanceMatrix.needsUpdate = true;
      posAttr.needsUpdate = true;
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(Math.max((now - lastTimeMs) / 1000, 0.001), 0.1);
      lastTimeMs = now;
      updateScene(dt);
      renderer.render(scene, camera);

      if (reducedMotionRef.current) {
        frameId = window.setTimeout(tick, 1500);
      } else if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);

      nucleusGeo.dispose();
      nucleusMat.dispose();
      shellGeo.dispose();
      shellMat.dispose();
      latticeGeo.dispose();
      latticeMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      ringGeo3.dispose();
      ringMat3.dispose();
      beaconGeo.dispose();
      beaconMat.dispose();
      satGeo.dispose();
      satMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <button
        type="button"
        onClick={onCoreClick}
        aria-label="Interactive AI Core fallback visual"
        className="relative flex h-[360px] w-full items-center justify-center rounded-2xl border border-[#00C8FF]/25 bg-[#071426] p-8"
      >
        <svg viewBox="0 0 240 240" className="h-64 w-64">
          <circle
            cx="120"
            cy="120"
            r="92"
            fill="none"
            stroke="#00C8FF"
            strokeOpacity="0.35"
            strokeDasharray="6 6"
            className="animate-orbit-slow origin-center"
          />
          <polygon
            points="120,48 182,84 182,156 120,192 58,156 58,84"
            fill="#030712"
            stroke="#00F0FF"
            strokeWidth="3"
          />
          <circle cx="120" cy="120" r="24" fill="#00C8FF" />
        </svg>
      </button>
    );
  }

  return (
    <div className="relative flex h-[340px] w-full items-center justify-center sm:h-[420px] lg:h-[480px]">
      {/* Dedicated isolated WebGL mount container */}
      <div
        ref={mountRef}
        data-testid="ai-core-3d-canvas"
        className="h-full w-full cursor-pointer"
        onClick={onCoreClick}
        role="button"
        tabIndex={0}
        aria-label="Interactive 3D AI Core. Click multiple times to unlock hidden NEXUS archive."
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onCoreClick();
          }
        }}
      />

      {/* Non-backdrop-filtered solid label anchored cleanly at bottom edge */}
      <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex items-center justify-between rounded-xl px-3.5 py-2 text-[11px] webgl-safe-panel">
        <span className="font-mono-code text-slate-700 dark:text-[#91A7C5]">
          Interactive 3D AI Core · Move cursor to steer
        </span>
        <span className="font-mono-code text-[#0072D6] dark:text-[#00F0FF]">
          {clickCount > 0 && clickCount < 5
            ? `Pulse ${clickCount}/5`
            : 'Click core to pulse'}
        </span>
      </div>
    </div>
  );
};

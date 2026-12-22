import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface LuxuryWebGLCanvasProps {
  className?: string;
  density?: 'hero' | 'banner';
}

/**
 * Lightweight Three.js / WebGL architectural ambient overlay.
 * Renders floating golden wireframe towers & drifting dust particles
 * tinted strictly to the brand palette (#00234B / #C5984E / #FAF4E7).
 */
export function LuxuryWebGLCanvas({
  className = '',
  density = 'hero',
}: LuxuryWebGLCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Respect user reduced-motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      // Gracefully skip if WebGL is unavailable
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 600;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0, 12);

    const goldColor = new THREE.Color('#C5984E');
    const ivoryColor = new THREE.Color('#FAF4E7');

    // Architectural wireframe group (right-biased so left typography stays ultra-clean)
    const archGroup = new THREE.Group();
    archGroup.position.set(density === 'hero' ? 3.8 : 4.2, -1.2, -1.5);
    scene.add(archGroup);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];

    const towerSpecs =
      density === 'hero'
        ? [
            { x: -1.6, z: 0.4, w: 1.4, h: 4.8, d: 1.4, op: 0.24 },
            { x: 0.3, z: -0.6, w: 1.9, h: 6.4, d: 1.9, op: 0.3 },
            { x: 2.3, z: 0.2, w: 1.3, h: 4.1, d: 1.3, op: 0.22 },
            { x: -0.3, z: 1.2, w: 1.1, h: 3.1, d: 1.1, op: 0.18 },
          ]
        : [
            { x: -1.0, z: 0, w: 1.5, h: 4.4, d: 1.5, op: 0.22 },
            { x: 1.1, z: -0.4, w: 1.8, h: 5.4, d: 1.8, op: 0.26 },
          ];

    towerSpecs.forEach((spec) => {
      const box = new THREE.BoxGeometry(spec.w, spec.h, spec.d);
      const edges = new THREE.EdgesGeometry(box);
      const lineMat = new THREE.LineBasicMaterial({
        color: goldColor,
        transparent: true,
        opacity: spec.op,
      });
      const wireframe = new THREE.LineSegments(edges, lineMat);
      wireframe.position.set(spec.x, spec.h / 2 - 2.6, spec.z);
      archGroup.add(wireframe);

      geometriesToDispose.push(box, edges);
      materialsToDispose.push(lineMat);
    });

    // Subtle floating gold geometric ring
    const ringGeo = new THREE.RingGeometry(2.6, 2.64, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: goldColor,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: density === 'hero' ? 0.18 : 0.14,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.38;
    ring.position.set(density === 'hero' ? 3.8 : 4.2, 0.4, -2.5);
    scene.add(ring);
    geometriesToDispose.push(ringGeo);
    materialsToDispose.push(ringMat);

    // Rising luxury gold & ivory dust particles
    const particleCount = density === 'hero' ? 75 : 40;
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      speeds[i] = 0.002 + Math.random() * 0.0045;

      const c = i % 3 === 0 ? ivoryColor : goldColor;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: density === 'hero' ? 0.085 : 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);
    geometriesToDispose.push(particlesGeo);
    materialsToDispose.push(particlesMat);

    // Smooth mouse parallax & scroll state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: MouseEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onPointerMove, { passive: true });

    let scrollOffset = window.scrollY;
    const onScroll = () => {
      scrollOffset = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // Resize observer for crisp responsiveness
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      // Architectural slow rotation + pointer parallax + scroll reaction
      const scrollFactor = Math.min(scrollOffset * 0.0007, 0.9);
      archGroup.rotation.y = elapsed * 0.065 + pointer.x * 0.2 + scrollFactor;
      archGroup.rotation.x = pointer.y * 0.08;
      archGroup.position.y = -1.2 + Math.sin(elapsed * 0.5) * 0.14 - scrollFactor * 0.6;

      ring.rotation.z = elapsed * 0.08;
      ring.rotation.y = pointer.x * 0.15;

      // Gentle upward drift for particles
      const attr = particlesGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let y = attr.getY(i) + speeds[i];
        if (y > 5.8) y = -5.8;
        attr.setY(i, y);
      }
      attr.needsUpdate = true;
      particles.rotation.y = elapsed * 0.015 + pointer.x * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [density]);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
}

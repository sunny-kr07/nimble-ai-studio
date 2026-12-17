import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeOrbitalBackdropProps {
  theme?: 'light' | 'dark';
  className?: string;
}

export const ThreeOrbitalBackdrop: React.FC<ThreeOrbitalBackdropProps> = ({
  theme = 'light',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = container.clientWidth || 800;
    let height = container.clientHeight || 600;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 11;

    const group = new THREE.Group();
    scene.add(group);

    // Orbital particle cloud arranged in inclined concentric ellipses
    const particleCount = 160;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorSlate = new THREE.Color(theme === 'light' ? '#244B59' : '#588fa3');
    const colorOrange = new THREE.Color('#F16A24');

    for (let i = 0; i < particleCount; i++) {
      const ring = i % 3;
      const radius = 2.8 + ring * 1.45 + (Math.random() - 0.5) * 0.35;
      const angle = (i / particleCount) * Math.PI * 2 * 3 + Math.random() * 0.4;
      const tilt = ring === 0 ? 0.35 : ring === 1 ? -0.25 : 0.15;

      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius * 0.62;
      const z = Math.sin(angle) * radius * tilt;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const c = i % 5 === 0 ? colorOrange : colorSlate;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: theme === 'light' ? 0.085 : 0.095,
      vertexColors: true,
      transparent: true,
      opacity: theme === 'light' ? 0.48 : 0.65,
      depthWrite: false,
    });

    const points = new THREE.Points(geometry, material);
    group.add(points);

    // Two hairline orbital torus rings
    const ringGeo1 = new THREE.TorusGeometry(3.6, 0.012, 8, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: theme === 'light' ? '#244B59' : '#F5F5F2',
      transparent: true,
      opacity: theme === 'light' ? 0.1 : 0.12,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = 1.12;
    ring1.rotation.y = 0.28;
    group.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(5.1, 0.01, 8, 112);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: '#F16A24',
      transparent: true,
      opacity: theme === 'light' ? 0.14 : 0.2,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = 1.28;
    ring2.rotation.y = -0.34;
    group.add(ring2);

    let mouseX = 0;
    let mouseY = 0;
    let isVisible = true;

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible || prefersReduced) return;
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.4;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.25;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || 800;
      height = container.clientHeight || 600;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', onResize);

    let animId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      if (!isVisible || document.hidden) {
        animId = 0;
        return;
      }
      const elapsed = clock.getElapsedTime();
      if (!prefersReduced) {
        group.rotation.z = elapsed * 0.045;
        ring1.rotation.z = elapsed * 0.08;
        ring2.rotation.z = -elapsed * 0.055;
        group.rotation.y += (mouseX - group.rotation.y) * 0.03;
        group.rotation.x += (mouseY - group.rotation.x) * 0.03;
      }
      renderer.render(scene, camera);
      if (!prefersReduced) {
        animId = requestAnimationFrame(renderFrame);
      }
    };

    const startLoop = () => {
      if (prefersReduced) {
        renderer.render(scene, camera);
        return;
      }
      if (!animId && isVisible && !document.hidden) {
        animId = requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (animId) {
        cancelAnimationFrame(animId);
        animId = 0;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    const onVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    renderFrame();

    return () => {
      stopLoop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    />
  );
};

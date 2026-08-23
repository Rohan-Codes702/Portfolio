import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Background3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;

    if (prefersReducedMotion) return;

    const particleCount = isTouch ? 30 : 60;
    let cancelled = false;
    let rafId;

    const w = window.innerWidth;
    const h = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 2000);
    camera.position.z = 600;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(1.5, window.devicePixelRatio));

    // Particles
    const pGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = [];
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 1400;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 1400;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 600;
      velocities.push({
        x: (Math.random() - 0.5) * 0.15,
        y: (Math.random() - 0.5) * 0.15,
      });
    }
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x00d4ff,
      size: 2.5,
      transparent: true,
      opacity: 0.35,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Connecting lines (limited)
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.06,
    });
    const connectDist = 200;
    const lineGroup = new THREE.Group();
    scene.add(lineGroup);

    // Grid plane (very subtle)
    const gridHelper = new THREE.GridHelper(2000, 40, 0x00d4ff, 0x00d4ff);
    gridHelper.material.opacity = 0.04;
    gridHelper.material.transparent = true;
    gridHelper.position.y = -300;
    gridHelper.rotation.x = Math.PI / 6;
    scene.add(gridHelper);

    let mouseX = 0, mouseY = 0;
    const onMouse = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouse);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    let t = 0;
    let lastLineUpdate = 0;
    function animate(time) {
      if (cancelled) return;
      rafId = requestAnimationFrame(animate);
      t += 0.0004;

      // Move particles
      const pos = pGeo.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        pos[i * 3] += velocities[i].x;
        pos[i * 3 + 1] += velocities[i].y;
        // Wrap
        if (pos[i * 3] > 700) pos[i * 3] = -700;
        if (pos[i * 3] < -700) pos[i * 3] = 700;
        if (pos[i * 3 + 1] > 700) pos[i * 3 + 1] = -700;
        if (pos[i * 3 + 1] < -700) pos[i * 3 + 1] = 700;
      }
      pGeo.attributes.position.needsUpdate = true;

      // Rebuild lines occasionally
      if (time - lastLineUpdate > 2000) {
        lastLineUpdate = time;
        lineGroup.clear();
        for (let i = 0; i < particleCount; i++) {
          for (let j = i + 1; j < particleCount; j++) {
            const dx = pos[i * 3] - pos[j * 3];
            const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
            const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
            const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (d < connectDist) {
              const g = new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]),
                new THREE.Vector3(pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2]),
              ]);
              lineGroup.add(new THREE.Line(g, lineMat));
              if (lineGroup.children.length > 40) break;
            }
          }
          if (lineGroup.children.length > 40) break;
        }
      }

      // Camera gentle drift + mouse follow
      camera.position.x += (mouseX * 30 - camera.position.x) * 0.02;
      camera.position.y += (-mouseY * 20 - camera.position.y) * 0.02;
      scene.rotation.y = t;

      renderer.render(scene, camera);
    }

    animate(0);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      pGeo.dispose();
      pMat.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="bg-canvas"
      aria-hidden="true"
    />
  );
}

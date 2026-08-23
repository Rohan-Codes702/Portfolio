import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function IntroScene({ onComplete }) {
  const canvasRef = useRef(null);
  const [exiting, setExiting] = useState(false);

  const handleEnter = () => {
    setExiting(true);
    setTimeout(onComplete, 600);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      // Skip intro immediately
      setTimeout(onComplete, 100);
      return;
    }

    let cancelled = false;
    let rafId;

    const w = canvas.offsetWidth || window.innerWidth;
    const h = canvas.offsetHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 3000);
    camera.position.z = 700;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(1.5, window.devicePixelRatio));

    // Floating geometric shapes
    const shapes = [];
    const geo1 = new THREE.IcosahedronGeometry(12, 0);
    const geo2 = new THREE.TetrahedronGeometry(14, 0);
    const geo3 = new THREE.OctahedronGeometry(10, 0);
    const mat = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });

    for (let i = 0; i < 18; i++) {
      const geos = [geo1, geo2, geo3];
      const mesh = new THREE.Mesh(geos[i % 3], mat);
      mesh.position.set(
        (Math.random() - 0.5) * 1200,
        (Math.random() - 0.5) * 900,
        (Math.random() - 0.5) * 400 - 100
      );
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      const speed = 0.002 + Math.random() * 0.004;
      shapes.push({ mesh, speed, axis: new THREE.Vector3(Math.random(), Math.random(), 0).normalize() });
      scene.add(mesh);
    }

    // Particles
    const pCount = 120;
    const pPositions = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 1600;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 1000;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 400;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({ color: 0x00d4ff, size: 2, transparent: true, opacity: 0.3 });
    scene.add(new THREE.Points(pGeo, pMat));

    let mouseX = 0, mouseY = 0;
    const onMouse = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouse);

    const onResize = () => {
      camera.aspect = canvas.offsetWidth / canvas.offsetHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
    };
    window.addEventListener("resize", onResize);

    let t = 0;
    function animate() {
      if (cancelled) return;
      rafId = requestAnimationFrame(animate);
      t += 0.005;

      shapes.forEach(({ mesh, speed, axis }) => {
        mesh.rotateOnAxis(axis, speed);
      });

      camera.position.x += (mouseX * 40 - camera.position.x) * 0.03;
      camera.position.y += (-mouseY * 25 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    }
    animate();

    // Auto-advance after 3.5s
    const autoTimer = setTimeout(() => {
      if (!cancelled) handleEnter();
    }, 3500);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      clearTimeout(autoTimer);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      pGeo.dispose();
      pMat.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={`intro-scene${exiting ? " intro-exit" : ""}`} role="dialog" aria-label="Portfolio intro">
      <canvas ref={canvasRef} className="intro-canvas" aria-hidden="true" />
      <div className="intro-grid" aria-hidden="true" />

      <div className="intro-content">
        <div className="intro-status">System Initializing</div>
        <h1 className="intro-name">
          Rohan <span className="accent">Mane</span>
        </h1>
        <div className="intro-role">Full-Stack Developer</div>
        <div className="intro-tagline">Building · Learning · Solving</div>

        <div className="intro-enter-btn">
          <button
            className="intro-enter"
            onClick={handleEnter}
            aria-label="Enter portfolio"
          >
            <span>ENTER</span>
            <span aria-hidden="true">→</span>
          </button>
          <button
            className="intro-skip"
            onClick={handleEnter}
            aria-label="Skip intro"
          >
            SKIP INTRO →
          </button>
        </div>
      </div>

      <div className="intro-progress" aria-hidden="true" />
    </div>
  );
}

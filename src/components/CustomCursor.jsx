import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isTouch || reducedMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;

    if (!dot || !ring || !label) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let ringX = mouseX;
    let ringY = mouseY;

    let rafId;

    /* -----------------------------------------
       MOUSE MOVEMENT
    ----------------------------------------- */

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Dot follows immediately
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

      // Label follows immediately
      label.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    };

    /* -----------------------------------------
       SMOOTH RING
       Faster than your previous 0.12
    ----------------------------------------- */

    const animate = () => {
      // 0.22 = much faster response
      ringX += (mouseX - ringX) * 0.22;
      ringY += (mouseY - ringY) * 0.22;

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    window.addEventListener("pointermove", onMove, {
      passive: true,
    });

    /* -----------------------------------------
       INTERACTIVE ELEMENTS
    ----------------------------------------- */

    const enterLink = () => {
      ring.classList.add("hover");
      label.textContent = "OPEN";
      label.classList.add("visible");
    };

    const enterProject = () => {
      ring.classList.add("project-hover");
      label.textContent = "VIEW";
      label.classList.add("visible");
    };

    const enterImage = () => {
      ring.classList.add("image-hover");
      label.textContent = "EXPLORE";
      label.classList.add("visible");
    };

    const leaveInteractive = () => {
      ring.classList.remove(
        "hover",
        "project-hover",
        "image-hover"
      );

      label.classList.remove("visible");
    };

    /* -----------------------------------------
       EVENT DELEGATION
       Works with dynamically rendered elements
    ----------------------------------------- */

    const onPointerOver = (e) => {
      const target = e.target;

      const link = target.closest("a, button");

      const project = target.closest(
        ".project-window, .achievement-plaque"
      );

      const image = target.closest(
        "img, .profile-photo-frame"
      );

      if (project) {
        enterProject();
        return;
      }

      if (image) {
        enterImage();
        return;
      }

      if (link) {
        enterLink();
        return;
      }
    };

    const onPointerOut = (e) => {
      const target = e.target;

      const interactive = target.closest(
        "a, button, .project-window, .achievement-plaque, img, .profile-photo-frame"
      );

      if (!interactive) return;

      const related = e.relatedTarget;

      if (related && interactive.contains(related)) {
        return;
      }

      leaveInteractive();
    };

    document.addEventListener(
      "pointerover",
      onPointerOver
    );

    document.addEventListener(
      "pointerout",
      onPointerOut
    );

    /* -----------------------------------------
       CLICK EFFECT
    ----------------------------------------- */

    const onClick = () => {
      dot.classList.add("click");

      setTimeout(() => {
        dot.classList.remove("click");
      }, 180);
    };

    document.addEventListener("pointerdown", onClick);

    /* -----------------------------------------
       CLEANUP
    ----------------------------------------- */

    return () => {
      window.removeEventListener("pointermove", onMove);

      document.removeEventListener(
        "pointerover",
        onPointerOver
      );

      document.removeEventListener(
        "pointerout",
        onPointerOut
      );

      document.removeEventListener(
        "pointerdown",
        onClick
      );

      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Small fast dot */}
      <div
        ref={dotRef}
        className="cursor-dot"
        aria-hidden="true"
      />

      {/* Fast smooth ring */}
      <div
        ref={ringRef}
        className="cursor-ring"
        aria-hidden="true"
      />

      {/* Interaction label */}
      <div
        ref={labelRef}
        className="cursor-label"
        aria-hidden="true"
      />
    </>
  );
}
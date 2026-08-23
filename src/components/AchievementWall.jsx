import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { FaTrophy, FaMedal } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { ACHIEVEMENTS } from "../data/content.js";

const ICONS = {
  leetcode: SiLeetcode,
  trophy: FaTrophy,
  medal: FaMedal,
};

function useCountUp(target, duration = 1500, shouldStart = false) {
  const [count, setCount] = useState(0);

  const targetNum = Number.parseInt(target, 10);

  useEffect(() => {
    if (!shouldStart || Number.isNaN(targetNum)) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setCount(targetNum);
      return;
    }

    let animationFrame;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out animation
      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(eased * targetNum));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(targetNum);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [targetNum, duration, shouldStart]);

  return count;
}

function AchievementPlaque({ achievement, index }) {
  const [inView, setInView] = useState(false);

  const ref = useRef(null);
  const specularRef = useRef(null);

  // Extract first number from title
  const numMatch = achievement.title.match(/\d+/);
  const targetNum = numMatch ? numMatch[0] : null;

  const count = useCountUp(
    targetNum || "0",
    1800,
    inView
  );

  // Detect when achievement enters viewport
  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      {
        threshold: 0.4,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // Mouse spotlight effect
  useEffect(() => {
    const plaque = ref.current;
    const specular = specularRef.current;

    if (!plaque || !specular) return;

    const isTouchDevice = window.matchMedia(
      "(pointer: coarse)"
    ).matches;

    if (isTouchDevice) return;

    const handleMouseMove = (event) => {
      const rect = plaque.getBoundingClientRect();

      const x =
        ((event.clientX - rect.left) / rect.width) * 100;

      const y =
        ((event.clientY - rect.top) / rect.height) * 100;

      specular.style.background = `
        radial-gradient(
          circle 100px at ${x}% ${y}%,
          rgba(0, 212, 255, 0.08),
          transparent
        )
      `;
    };

    const handleMouseLeave = () => {
      specular.style.background = "none";
    };

    plaque.addEventListener("mousemove", handleMouseMove);
    plaque.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      plaque.removeEventListener(
        "mousemove",
        handleMouseMove
      );
      plaque.removeEventListener(
        "mouseleave",
        handleMouseLeave
      );
    };
  }, []);

  const Icon = ICONS[achievement.icon] || FaTrophy;

  // Replace the number with animated number
  const titleDisplay = targetNum
    ? achievement.title.replace(
        targetNum,
        inView ? `${count}+` : `${targetNum}+`
      )
    : achievement.title;

  return (
    <motion.div
      ref={ref}
      className="achievement-plaque"
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.3,
      }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.23, 1, 0.32, 1],
      }}
    >
      <div
        className="achievement-spotlight"
        ref={specularRef}
        aria-hidden="true"
      />

      <div className="achievement-icon-wrap">
        <Icon aria-hidden="true" />
      </div>

      <h3 className="achievement-title">
        {titleDisplay}
      </h3>

      <p className="achievement-detail">
        {achievement.detail}
      </p>
    </motion.div>
  );
}

export default function AchievementWall() {
  return (
    <section id="achievements">
      <div className="container">
        <div className="section-eyebrow">
          // achievement archive
        </div>

        <h2 className="section-title">
          Milestones
        </h2>

        <div className="section-divider" />

        <div className="achievements-wall">
          {ACHIEVEMENTS.map((achievement, index) => (
            <AchievementPlaque
              key={`${achievement.title}-${index}`}
              achievement={achievement}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
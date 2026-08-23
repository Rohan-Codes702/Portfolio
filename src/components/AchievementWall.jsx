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
  const targetNum = parseInt(target, 10);

  useEffect(() => {
    if (!shouldStart || isNaN(targetNum)) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setCount(targetNum);
      return;
    }

    const start = performance.now();
    const animate = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * targetNum));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [targetNum, duration, shouldStart]);

  return count;
}

function AchievementPlaque({ achievement, index }) {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);
  const specularRef = useRef(null);

  // Extract number from title for count-up
  const numMatch = achievement.title.match(/\d+/);
  const targetNum = numMatch ? numMatch[0] : null;
  const count = useCountUp(targetNum || "0", 1800, inView);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.4 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const plaque = ref.current;
    if (!plaque || !specularRef.current) return;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const onMove = (e) => {
      const rect = plaque.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      specularRef.current.style.background = `radial-gradient(circle 100px at ${x}% ${y}%, rgba(0,212,255,0.08), transparent)`;
    };
    const onLeave = () => {
      if (specularRef.current) specularRef.current.style.background = "none";
    };

    plaque.addEventListener("mousemove", onMove);
    plaque.addEventListener("mouseleave", onLeave);
    return () => {
      plaque.removeEventListener("mousemove", onMove);
      plaque.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const Icon = ICONS[achievement.icon] || FaTrophy;
  const titleDisplay = targetNum
    ? achievement.title.replace(targetNum, inView ? `${count}+` : `${targetNum}+`)
    : achievement.title;

  return (
    <motion.div
      ref={ref}
      className="achievement-plaque"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.23, 1, 0.32, 1] }}
    >
      <div className="achievement-spotlight" ref={specularRef} aria-hidden="true" />

      <div className="achievement-icon-wrap">
        <Icon aria-hidden="true" />
      </div>

      <h3 className="achievement-title">{titleDisplay}</h3>
      <p className="achievement-detail">{achievement.detail}</p>
    </motion.div>
  );
}

export default function AchievementWall() {
  return (
    <section id="achievements">
      <div className="container">
        <div className="section-eyebrow">// achievement archive</div>
        <h2 className="section-title">Milestones</h2>
        <div className="section-divider" />

        <div className="achievements-wall">
          {ACHIEVEMENTS.map((a, i) => (
            <AchievementPlaque key={i} achievement={a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

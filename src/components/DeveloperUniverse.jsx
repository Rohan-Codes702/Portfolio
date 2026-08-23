import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { STATS, TITLE, LOCATION, EDUCATION } from "../data/content.js";

const UNIVERSE_ITEMS = [
  { value: "500+", label: "LeetCode Problems", sub: "DSA · Algorithms" },
  { value: "10+", label: "Full-Stack Apps", sub: "MERN Production-style" },
  { value: "8.05", label: "CGPA", sub: "B.Tech CSE · SITCOE" },
  { value: "50+", label: "REST APIs Built", sub: "Node.js · Express.js" },
];

export default function DeveloperUniverse() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".universe-object").forEach((el, i) => {
              el.style.transitionDelay = `${i * 0.1}s`;
              el.classList.add("reveal", "visible");
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="universe" className="universe-section" ref={sectionRef}>
      <div className="container">
        <div className="section-eyebrow">// developer universe</div>
        <h2 className="section-title">The Numbers</h2>
        <div className="section-divider" />

        <div className="universe-grid">
          {UNIVERSE_ITEMS.map((item, i) => (
            <motion.div
              key={i}
              className="universe-object"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -8 }}
            >
              <div className="universe-value">{item.value}</div>
              <div className="universe-label">{item.label}</div>
              {item.sub && <div className="universe-sub">{item.sub}</div>}
            </motion.div>
          ))}
        </div>

        {/* Bio strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          style={{
            marginTop: 64,
            padding: "32px 40px",
            background: "var(--bg-2)",
            border: "1px solid var(--glass-border)",
            borderRadius: 20,
            display: "flex",
            gap: 40,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div>
            <div className="section-eyebrow" style={{ marginBottom: 8 }}>Current Role</div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700 }}>
              {TITLE}
            </div>
          </div>
          <div style={{ width: "1px", height: 48, background: "var(--glass-border)" }} />
          <div>
            <div className="section-eyebrow" style={{ marginBottom: 8 }}>Education</div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600 }}>
              {EDUCATION[0]?.title} · {EDUCATION[0]?.institute}
            </div>
            <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
              {EDUCATION[0]?.score} · {EDUCATION[0]?.duration}
            </div>
          </div>
          <div style={{ width: "1px", height: 48, background: "var(--glass-border)" }} />
          <div>
            <div className="section-eyebrow" style={{ marginBottom: 8 }}>Location</div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600 }}>
              {LOCATION}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

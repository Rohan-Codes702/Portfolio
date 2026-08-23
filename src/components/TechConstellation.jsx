import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SKILLS_GROUPS } from "../data/content.js";
import { SKILL_ICON_MAP } from "../data/skillIcons.js";

// Flatten all skills into one list for the constellation
const ALL_SKILLS = SKILLS_GROUPS.flatMap((g) =>
  g.skills.map((s) => ({ name: s, group: g.name, color: g.accent }))
);

// Related technology map for hover highlighting
const RELATED = {
  "React.js": ["Redux Toolkit", "React Router", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  "Node.js": ["Express.js", "RESTful APIs", "JWT Authentication", "MongoDB", "Mongoose"],
  "Express.js": ["Node.js", "RESTful APIs", "JWT Authentication", "MongoDB"],
  MongoDB: ["Mongoose", "MongoDB Atlas", "Node.js", "Express.js"],
  JavaScript: ["React.js", "Node.js", "HTML5", "CSS3"],
  "Redux Toolkit": ["React.js", "JavaScript"],
  DSA: ["Java", "JavaScript", "OOP"],
  Java: ["OOP", "DSA"],
};

export default function TechConstellation() {
  const [hovered, setHovered] = useState(null);

  const related = hovered ? RELATED[hovered] || [] : [];

  return (
    <section id="skills">
      <div className="container">
        <div className="section-eyebrow">// tech constellation</div>
        <h2 className="section-title">Technology Stack</h2>
        <div className="section-divider" />

        {/* Skill Groups Grid */}
        <div className="skills-fallback-grid">
          {SKILLS_GROUPS.map((group, gi) => (
            <motion.div
              key={gi}
              className="skill-group-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: gi * 0.08, ease: [0.23, 1, 0.32, 1] }}
            >
              <div
                className="skill-group-name"
                style={{ color: group.accent }}
              >
                {group.name}
              </div>
              <div className="skill-chips">
                {group.skills.map((skill, si) => {
                  const meta = SKILL_ICON_MAP[skill];
                  const Icon = meta?.Icon;
                  const isHoveredSkill = hovered === skill;
                  const isRelated = related.includes(skill);
                  const isDimmed = hovered && !isHoveredSkill && !isRelated;

                  return (
                    <motion.div
                      key={si}
                      className="skill-chip"
                      style={{
                        opacity: isDimmed ? 0.3 : 1,
                        borderColor: isHoveredSkill
                          ? (meta?.color || group.accent)
                          : isRelated
                          ? "rgba(0,212,255,0.3)"
                          : undefined,
                        color: isHoveredSkill
                          ? (meta?.color || group.accent)
                          : isRelated
                          ? "var(--accent)"
                          : undefined,
                      }}
                      onMouseEnter={() => setHovered(skill)}
                      onMouseLeave={() => setHovered(null)}
                      whileHover={{ scale: 1.05, y: -2 }}
                      transition={{ duration: 0.15 }}
                    >
                      {Icon && (
                        <Icon style={{ color: meta?.color, width: 14, height: 14 }} />
                      )}
                      <span>{skill}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Hover hint */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{
                marginTop: 24,
                textAlign: "center",
                fontFamily: "var(--font-mono)",
                fontSize: 12,
                color: "var(--accent)",
                letterSpacing: "0.1em",
              }}
            >
              ✦ {hovered}
              {related.length > 0 && (
                <span style={{ color: "var(--text-secondary)" }}>
                  {" "}→ works with:{" "}
                  {related.slice(0, 4).join(", ")}
                </span>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

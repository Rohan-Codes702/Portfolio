import { motion } from "framer-motion";
import { EDUCATION, EXPERIENCES } from "../data/content.js";

export default function CareerPath() {
  return (
    <section id="career">
      <div className="container">
        <div className="section-eyebrow">// career path</div>
        <h2 className="section-title">Education & Experience</h2>
        <div className="section-divider" />

        <div className="career-grid">
          {/* Education Column */}
          <div>
            <div className="career-column-title" style={{ color: "var(--accent)" }}>
              Education
            </div>
            <div className="career-items">
              {EDUCATION.map((edu, i) => (
                <motion.div
                  key={i}
                  className="career-item"
                  initial={{ opacity: 0, x: -32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
                >
                  <div className="career-item-level" style={{ color: "var(--accent)" }}>
                    {edu.level}
                  </div>
                  <div className="career-item-title">{edu.title}</div>
                  <div className="career-item-org">{edu.institute}</div>
                  <div className="career-item-meta">
                    <span className="career-chip">{edu.duration}</span>
                    <span className="career-chip">{edu.score}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Experience Column */}
          <div>
            <div className="career-column-title" style={{ color: "var(--accent-green)" }}>
              Experience
            </div>
            <div className="career-items">
              {EXPERIENCES.map((exp, i) => (
                <motion.div
                  key={i}
                  className="career-item"
                  initial={{ opacity: 0, x: 32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
                >
                  <div className="career-item-level" style={{ color: "var(--accent-green)" }}>
                    Internship
                  </div>
                  <div className="career-item-title">{exp.title}</div>
                  <div className="career-item-org">{exp.company}</div>
                  <div className="career-item-meta">
                    <span className="career-chip">{exp.duration}</span>
                  </div>
                  {exp.description && (
                    <div className="career-highlights">
                      {exp.description.map((line, li) => (
                        <div key={li} className="career-highlight">{line}</div>
                      ))}
                    </div>
                  )}
                  {exp.tags && (
                    <div className="career-tags">
                      {exp.tags.map((t, ti) => (
                        <span key={ti} className="chip" style={{ fontSize: 10, padding: "3px 8px" }}>{t}</span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}

                      </div>
          </div>
        </div>
      </div>
    </section>
  );
}

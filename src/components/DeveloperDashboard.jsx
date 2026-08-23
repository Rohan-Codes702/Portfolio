import { motion } from "framer-motion";
import { TITLE, PROJECTS, EXPERIENCES, EDUCATION, STATS } from "../data/content.js";

const ROWS = [
  { key: "PRIMARY STACK", val: "MERN (MongoDB · Express · React · Node)", accent: false },
  { key: "DSA SOLVED", val: "500+ LeetCode Problems", accent: true },
  { key: "EXPERIENCE", val: `${EXPERIENCES[0]?.company} — ${EXPERIENCES[0]?.title}`, accent: false },
  { key: "PROJECTS", val: `10+ Full-Stack Applications`, accent: false },
  { key: "EDUCATION", val: `${EDUCATION[0]?.title} · ${EDUCATION[0]?.institute}`, accent: false },
  { key: "CGPA", val: EDUCATION[0]?.score || "8.05/10", accent: false },
  { key: "STATUS", val: "AVAILABLE FOR OPPORTUNITIES", accent: false, success: true },
];

export default function DeveloperDashboard() {
  return (
    <section id="dashboard">
      <div className="container">
        <div className="section-eyebrow">// system status</div>
        <h2 className="section-title">Dashboard</h2>
        <div className="section-divider" />

        <motion.div
          className="dashboard-panel"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="dashboard-header">
            <span className="dashboard-title">ROHAN MANE · DEVELOPER PROFILE</span>
            <div className="dashboard-status">
              <div className="status-dot" />
              ONLINE
            </div>
          </div>

          <div className="dashboard-grid">
            {ROWS.map((row, i) => (
              <motion.div
                key={i}
                className="dashboard-row"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <div className="dashboard-key">{row.key}</div>
                <div
                  className={`dashboard-val${row.accent ? " accent" : ""}${row.success ? " success" : ""}`}
                >
                  {row.success && <span style={{ marginRight: 6 }}>●</span>}
                  {row.val}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

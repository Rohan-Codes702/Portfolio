import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { PROJECTS } from "../data/content.js";

export default function BuildLab({ onOpenProject }) {
  const featured = PROJECTS.find((p) => p.featured);
  const others = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="lab">
      <div className="container">
        <div className="section-eyebrow">// build lab</div>
        <h2 className="section-title">Projects</h2>
        <div className="section-divider" />

        {/* Featured Project */}
        {featured && (
          <FeaturedProject
            project={featured}
            onOpen={() => onOpenProject(featured)}
          />
        )}

        {/* Other Projects as Windows */}
        {others.length > 0 && (
          <div className="project-windows-grid" style={{ marginTop: 48 }}>
            {others.map((project, i) => (
              <ProjectWindow
                key={i}
                project={project}
                onOpen={() => onOpenProject(project)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function FeaturedProject({ project, onOpen }) {
  return (
    <motion.div
      className="buildlab-featured"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      style={{ "--project-accent": project.accent }}
    >
      {/* Info */}
      <div>
        <span className="featured-badge-label">Featured Project</span>
        <div className="featured-project-sub">{project.role}</div>
        <h3 className="featured-project-title">{project.title}</h3>
        <p className="featured-project-desc">{project.description}</p>

        <div className="featured-project-stats">
          {[project.stat, project.stat2, project.stat3]
            .filter(Boolean)
            .map((s, i) => (
              <div className="featured-stat" key={i}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
        </div>

        <div className="featured-stack">
          {project.stack.map((t, i) => (
            <span key={i} className="chip" style={{ fontSize: 10 }}>
              {t}
            </span>
          ))}
        </div>

        <div className="featured-actions">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              onClick={(e) => e.stopPropagation()}
            >
              <FaGithub /> GitHub
            </a>
          )}
          <button className="btn btn-primary" onClick={onOpen}>
            View Details
          </button>
        </div>
      </div>

      {/* AI Visualization */}
    
<div className="ai-viz">
  <div className="xray-frame">
    <img
      src="/public/dental-xray.png.jpeg"
      alt="Dental panoramic X-ray"
      className="xray-image"
    />

    {/* Scanning animation */}
    <div className="xray-scan-line" aria-hidden="true" />
    

    {/* Detection box 1 */}
    <div
      className="ai-box"
      style={{
        width: 60,
        height: 44,
        top: "28%",
        left: "22%",
      }}
      aria-hidden="true"
    />

    {/* Detection box 2 */}
    <div
      className="ai-box"
      style={{
        width: 48,
        height: 36,
        top: "52%",
        right: "18%",
        animationDelay: "0.4s",
      }}
      aria-hidden="true"
    />
  </div>

  {/* Confidence */}
  <div
    style={{
      position: "absolute",
      bottom: 0,
      left: "50%",
      transform: "translateX(-50%)",
      textAlign: "center",
    }}
  >
    <div className="ai-confidence">
      90%<span> confidence</span>
    </div>
  </div>

  {/* AI Labels */}
  <div
    style={{
      position: "absolute",
      top: 8,
      right: 0,
      display: "flex",
      flexDirection: "column",
      gap: 6,
    }}
    aria-hidden="true"
  >
    {["YOLOv8", "PyTorch", "AI DETECTION"].map((l, i) => (
      <div key={i} className="ai-label">
        {l}
      </div>
    ))}
  </div>
</div>
    </motion.div>
  );
} 

function ProjectWindow({ project, onOpen }) {
  return (
    <motion.div
      className="project-window"
      style={{ "--project-accent": project.accent }}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      aria-label={`Open ${project.title} details`}
      onKeyDown={(e) => e.key === "Enter" && onOpen()}
    >
      {/* Window Chrome */}
      <div className="window-chrome">
        <div className="window-dot" />
        <div className="window-dot" />
        <div className="window-dot" />
        <div className="window-url">
          {project.title.toLowerCase().replace(/\s/g, "-")}.dev
        </div>
      </div>

      {/* Content */}
      <div className="window-body">
        <div className="window-role">{project.role}</div>
        <h3 className="window-title">{project.title}</h3>
        <p className="window-desc">{project.description}</p>

        {project.stat && (
          <div className="window-stat">
            <strong>{project.stat.value}</strong>
            {project.stat.label}
          </div>
        )}

        <div className="window-stack">
          {project.stack.slice(0, 5).map((t, i) => (
            <span key={i} className="chip">
              {t}
            </span>
          ))}
        </div>

        <div className="window-open-btn">
          <span>Open Project</span>
          <span>→</span>
        </div>
      </div>
    </motion.div>
  );
}

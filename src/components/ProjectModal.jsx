import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { CloseIcon } from "./Icons.jsx";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} details`}
        >
          <motion.div
            className="modal-card"
            style={{ "--project-accent": project.accent }}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" onClick={onClose} aria-label="Close modal">
              <CloseIcon width="18" height="18" />
            </button>

            {project.role && <div className="modal-role">{project.role}</div>}
            <h2 className="modal-title">{project.title}</h2>
            <p className="modal-overview">{project.description}</p>

            {/* Stats */}
            {(project.stat || project.stat2 || project.stat3) && (
              <>
                <h3 className="modal-subhead">Key Metrics</h3>
                <div style={{ display: "flex", gap: 32, marginBottom: 24, flexWrap: "wrap" }}>
                  {[project.stat, project.stat2, project.stat3].filter(Boolean).map((s, i) => (
                    <div key={i}>
                      <div style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 700, color: project.accent || "var(--accent)", letterSpacing: "-0.02em" }}>
                        {s.value}
                      </div>
                      <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.1em", color: "var(--text-secondary)", textTransform: "uppercase" }}>
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            <h3 className="modal-subhead">Key Features & My Contribution</h3>
            <ul className="modal-list">
              {project.highlights?.map((h, i) => <li key={i}>{h}</li>)}
            </ul>

            <h3 className="modal-subhead">Technologies</h3>
            <div className="modal-tags">
              {project.stack.map((t, i) => (
                <span className="modal-tag" key={i}>{t}</span>
              ))}
            </div>

            <div className="modal-actions">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <FaGithub style={{ marginRight: 8 }} />
                  View on GitHub
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <FaExternalLinkAlt style={{ marginRight: 8 }} />
                  Live Demo
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

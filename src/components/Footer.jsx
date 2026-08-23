import { motion } from "framer-motion";
import { FULL_NAME, SOCIAL_LINKS, EMAIL } from "../data/content.js";
import {
  GitHubIcon,
  LinkedInIcon,
  LeetCodeIcon,
  GeeksforGeeksIcon,
  EmailIcon,
} from "./Icons.jsx";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="footer-code">
            &lt; <span className="accent">{FULL_NAME}</span> /&gt;
            <span className="footer-cursor" aria-hidden="true" />
          </div>
          <div className="footer-role">Full-Stack Developer</div>
        </motion.div>

        <motion.div
          className="footer-social"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          {SOCIAL_LINKS.GitHub && (
            <a href={SOCIAL_LINKS.GitHub} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
          )}
          {SOCIAL_LINKS.LinkedIn && (
            <a href={SOCIAL_LINKS.LinkedIn} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
          )}
          {SOCIAL_LINKS.LeetCode && (
            <a href={SOCIAL_LINKS.LeetCode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode">
              <LeetCodeIcon />
            </a>
          )}
          {SOCIAL_LINKS.GeeksforGeeks && (
            <a href={SOCIAL_LINKS.GeeksforGeeks} target="_blank" rel="noopener noreferrer" aria-label="GeeksforGeeks">
              <GeeksforGeeksIcon />
            </a>
          )}
          <a href={`mailto:${EMAIL}`} aria-label="Email">
            <EmailIcon />
          </a>
        </motion.div>

        <motion.p
          className="footer-copy"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          © 2026 {FULL_NAME}. Designed & built with ♥
        </motion.p>
      </div>
    </footer>
  );
}

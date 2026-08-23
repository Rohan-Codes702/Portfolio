import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FULL_NAME,
  EMAIL,
  RESUME_URL,
  PROFILE_PHOTO,
  BIO,
  CORE_STACK,
  SOCIAL_LINKS,
} from "../data/content.js";
import {
  GitHubIcon,
  LinkedInIcon,
  LeetCodeIcon,
  GeeksforGeeksIcon,
  EmailIcon,
  DownloadIcon,
} from "./Icons.jsx";

const ROLE_TITLES = [
  "Full-Stack Developer",
  "MERN Stack Engineer",
  "React · Node · MongoDB",
  "500+ DSA Problems Solved",
];

function useTypewriter(titles, speed = 100, pause = 2000) {
  const [text, setText] = useState("");
  const [titleIdx, setTitleIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const charRef = useRef(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setText(titles[0]);
      return;
    }

    const tick = () => {
      const current = titles[titleIdx];
      if (!isDeleting) {
        setText(current.substring(0, charRef.current + 1));
        charRef.current++;
        if (charRef.current === current.length) {
          setTimeout(() => setIsDeleting(true), pause);
          return;
        }
      } else {
        setText(current.substring(0, charRef.current - 1));
        charRef.current--;
        if (charRef.current === 0) {
          setIsDeleting(false);
          setTitleIdx((i) => (i + 1) % titles.length);
          return;
        }
      }
    };

    const id = setTimeout(tick, isDeleting ? 50 : speed);
    return () => clearTimeout(id);
  }, [text, isDeleting, titleIdx, titles, speed, pause]);

  return text;
}

export default function Hero() {
  const cardRef = useRef(null);
  const specularRef = useRef(null);
  const [imgError, setImgError] = useState(false);
  const typeText = useTypewriter(ROLE_TITLES);

  const firstName = FULL_NAME.split(" ")[0];
  const lastName = FULL_NAME.split(" ").slice(1).join(" ");

  // 3D card tilt on mouse move
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || prefersReducedMotion) return;


    const onMove = (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const rx = ((e.clientY - cy) / rect.height) * -16;
      const ry = ((e.clientX - cx) / rect.width) * 16;
      card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`;
      if (specularRef.current) {
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        specularRef.current.style.background = `radial-gradient(circle 100px at ${x}% ${y}%, rgba(255,255,255,0.07), transparent)`;
      }
    };
    const onLeave = () => {
      card.style.transform = "perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)";
      if (specularRef.current) specularRef.current.style.background = "none";
    };

    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", onLeave);
    return () => {
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: i * 0.12, ease: [0.23, 1, 0.32, 1] },
    }),
  };

  return (
    <section id="home" className="hero">
      <div className="hero-inner">
        {/* Left: Text Content */}
        <div className="hero-left">
          <motion.div
            className="hero-eyebrow"
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            // developer.portfolio
          </motion.div>

          <motion.div
            className="hero-greeting"
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            Hello, I'm
          </motion.div>

          <motion.h1
            className="hero-name"
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            {firstName}
            <br />
            <span className="accent">{lastName}</span>
          </motion.h1>

          <motion.div
            className="hero-title typewriter-text"
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            aria-live="polite"
          >
            {typeText}
          </motion.div>

          <motion.p
            className="hero-bio"
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            {BIO}
          </motion.p>

          <motion.div
            className="hero-cta"
            custom={5}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <a
              href="#lab"
              className="btn btn-primary"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#lab")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              View Work
            </a>
            <a
              href={RESUME_URL}
              className="btn btn-outline"
              download
              target="_blank"
              rel="noopener noreferrer"
            >
              <DownloadIcon width="15" height="15" />
              Resume
            </a>
          </motion.div>

          <motion.div
            className="hero-social"
            custom={6}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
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
        </div>

        {/* Right: 3D Profile Card */}
        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="profile-3d-wrapper">
            <div className="profile-3d-card" ref={cardRef}>
              <div className="profile-specular" ref={specularRef} />

              {/* Photo */}
              <div className="profile-photo-frame">
                {!imgError ? (
                  <img
                    src={PROFILE_PHOTO}
                    alt={FULL_NAME}
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="profile-avatar-fallback" aria-label={FULL_NAME}>
                    RM
                  </div>
                )}
              </div>

              <div className="profile-card-name">{FULL_NAME}</div>
              <div className="profile-card-title">Full-Stack Developer · MERN</div>

              <div className="profile-card-stack">
                {CORE_STACK.slice(0, 4).map((s) => (
                  <span key={s} className="chip">{s}</span>
                ))}
              </div>

              <div className="profile-card-actions">
                <a
                  href="#lab"
                  className="btn btn-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#lab")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  View Work
                </a>
                <a
                  href={RESUME_URL}
                  className="btn btn-outline"
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Resume
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Hint */}
      <div className="scroll-hint" aria-hidden="true">
        <div className="scroll-hint-line" />
        <div className="scroll-hint-label">scroll</div>
      </div>
    </section>
  );
}

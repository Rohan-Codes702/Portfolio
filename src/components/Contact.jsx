import { motion } from "framer-motion";
import {
  EMAIL,
  PHONE,
  RESUME_URL,
  SOCIAL_LINKS,
} from "../data/content.js";

import ContactForm from "./ContactForm.jsx";

import {
  GitHubIcon,
  LinkedInIcon,
  LeetCodeIcon,
  GeeksforGeeksIcon,
  EmailIcon,
  DownloadIcon,
} from "./Icons.jsx";

export default function Contact() {
  return (
    <section id="contact">
      <div className="container">

        {/* =========================================
            BIG CTA
        ========================================= */}

        <motion.div
          style={{
            textAlign: "center",
            marginBottom: 80,
          }}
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
            amount: 0.2,
          }}
          transition={{
            duration: 0.8,
            ease: [0.23, 1, 0.32, 1],
          }}
        >
          <div className="section-eyebrow">
            // let's build
          </div>

          <h2
            className="contact-headline"
            style={{ marginBottom: 24 }}
          >
            WHAT
            <br />
            SHOULD WE
            <br />
            <span className="accent">
              BUILD NEXT?
            </span>
          </h2>

          <p className="contact-sub">
            Let's build something meaningful together.
          </p>
        </motion.div>


        {/* =========================================
            CONTACT LAYOUT
        ========================================= */}

        <div className="contact-layout">

          {/* =======================================
              LEFT — CONTACT INFORMATION
          ======================================= */}

          <motion.div
            className="contact-info"
            initial={{
              opacity: 0,
              x: -32,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.6,
              ease: [0.23, 1, 0.32, 1],
            }}
          >

            {/* EMAIL */}

            <div>
              <div className="contact-info-label">
                Email
              </div>

              <a
                href={`mailto:${EMAIL}`}
                className="contact-info-email"
              >
                <EmailIcon
                  style={{
                    width: 18,
                    height: 18,
                  }}
                />

                {EMAIL}
              </a>
            </div>


            {/* PHONE */}

            <div>
              <div className="contact-info-label">
                Phone
              </div>

              <a
                href={`tel:${PHONE.replace(/\s+/g, "")}`}
                className="contact-info-email"
              >
                <span
                  style={{
                    width: 18,
                    height: 18,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 16,
                  }}
                >
                  📞
                </span>

                {PHONE}
              </a>
            </div>


            {/* SOCIALS */}

            <div>
              <div
                className="contact-info-label"
                style={{
                  marginBottom: 12,
                }}
              >
                Socials
              </div>

              <div className="contact-social-row">

                {SOCIAL_LINKS.GitHub && (
                  <a
                    href={SOCIAL_LINKS.GitHub}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-link"
                    aria-label="GitHub"
                  >
                    <GitHubIcon
                      style={{
                        width: 14,
                        height: 14,
                      }}
                    />

                    GitHub
                  </a>
                )}


                {SOCIAL_LINKS.LinkedIn && (
                  <a
                    href={SOCIAL_LINKS.LinkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-link"
                    aria-label="LinkedIn"
                  >
                    <LinkedInIcon
                      style={{
                        width: 14,
                        height: 14,
                      }}
                    />

                    LinkedIn
                  </a>
                )}


                {SOCIAL_LINKS.LeetCode && (
                  <a
                    href={SOCIAL_LINKS.LeetCode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-link"
                    aria-label="LeetCode"
                  >
                    <LeetCodeIcon
                      style={{
                        width: 14,
                        height: 14,
                      }}
                    />

                    LeetCode
                  </a>
                )}


                {SOCIAL_LINKS.GeeksforGeeks && (
                  <a
                    href={SOCIAL_LINKS.GeeksforGeeks}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-link"
                    aria-label="GeeksforGeeks"
                  >
                    <GeeksforGeeksIcon
                      style={{
                        width: 14,
                        height: 14,
                      }}
                    />

                    GFG
                  </a>
                )}

              </div>
            </div>


            {/* RESUME */}

            <div>
              <div
                className="contact-info-label"
                style={{
                  marginBottom: 12,
                }}
              >
                Resume
              </div>

              <a
                href={RESUME_URL}
                className="btn btn-outline"
                download
                target="_blank"
                rel="noopener noreferrer"
              >
                <DownloadIcon
                  width="15"
                  height="15"
                />

                Download Resume
              </a>
            </div>


            {/* AVAILABILITY */}

            <div
              style={{
                padding: "20px 24px",
                background: "var(--bg-2)",
                border: "1px solid var(--glass-border)",
                borderRadius: 12,
                marginTop: 8,
              }}
            >

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 8,
                }}
              >

                <div
                  className="status-dot"
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "var(--accent-green)",
                    animation:
                      "statusPulse 2s ease-in-out infinite",
                    boxShadow:
                      "0 0 8px var(--accent-green)",
                  }}
                />

                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    letterSpacing: "0.15em",
                    color: "var(--accent-green)",
                    textTransform: "uppercase",
                  }}
                >
                  Available
                </span>

              </div>


              <div
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: 13,
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                }}
              >
                Open to Full-Stack / MERN developer
                roles, internships, and collaborations.
                I usually reply within a day.
              </div>

            </div>

          </motion.div>


          {/* =======================================
              RIGHT — CONTACT FORM
          ======================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: 32,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.6,
              delay: 0.1,
              ease: [0.23, 1, 0.32, 1],
            }}
          >
            <ContactForm email={EMAIL} />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
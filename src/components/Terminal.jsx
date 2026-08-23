import { useState, useRef, useEffect } from "react";
import {
  FULL_NAME,
  TITLE,
  SKILLS_GROUPS,
  PROJECTS,
  ACHIEVEMENTS,
  LOCATION,
} from "../data/content.js";

const COMMANDS = {
  whoami: () => [
    { type: "output highlight", text: FULL_NAME },
    { type: "output", text: TITLE },
    { type: "output", text: `📍 ${LOCATION}` },
    { type: "output", text: "MERN Stack Developer · 500+ LeetCode" },
  ],
  skills: () => {
    const lines = [{ type: "output accent", text: "TECHNICAL SKILLS:" }];
    SKILLS_GROUPS.forEach((g) => {
      lines.push({ type: "output", text: `  ${g.name}: ${g.skills.join(" · ")}` });
    });
    return lines;
  },
  projects: () => {
    const lines = [{ type: "output accent", text: "PROJECTS:" }];
    PROJECTS.forEach((p) => {
      lines.push({ type: "output highlight", text: `  → ${p.title}` });
      lines.push({ type: "output", text: `     ${p.description.substring(0, 80)}...` });
      lines.push({ type: "output", text: `     Stack: ${p.stack.slice(0, 4).join(", ")}` });
    });
    return lines;
  },
  achievements: () => {
    const lines = [{ type: "output accent", text: "ACHIEVEMENTS:" }];
    ACHIEVEMENTS.forEach((a) => {
      lines.push({ type: "output highlight", text: `  ★ ${a.title}` });
      lines.push({ type: "output", text: `    ${a.detail.substring(0, 80)}` });
    });
    return lines;
  },
  status: () => [
    { type: "output accent", text: "SYSTEM STATUS:" },
    { type: "output success", text: "  ● STATUS: AVAILABLE FOR OPPORTUNITIES" },
    { type: "output", text: `  → Open to: Full-Stack / MERN Developer roles` },
    { type: "output", text: `  → Internships & Collaborations welcome` },
    { type: "output", text: `  → Usually replies within 24 hours` },
  ],
  help: () => [
    { type: "output accent", text: "AVAILABLE COMMANDS:" },
    { type: "output", text: "  whoami        — Who is Rohan Mane?" },
    { type: "output", text: "  skills        — Technical skills & stack" },
    { type: "output", text: "  projects      — Projects & builds" },
    { type: "output", text: "  achievements  — Awards & milestones" },
    { type: "output", text: "  status        — Current availability" },
    { type: "output", text: "  clear         — Clear terminal" },
  ],
};

const INITIAL_LINES = [
  { type: "output accent", text: `Welcome to Rohan's dev terminal.` },
  { type: "output", text: `Type a command below or click one of the quick commands.` },
  { type: "output", text: `Try: whoami  ·  skills  ·  projects  ·  achievements  ·  status` },
];

export default function Terminal() {
  const [lines, setLines] = useState(INITIAL_LINES);
  const bodyRef = useRef(null);

  const runCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    const newLines = [...lines, { type: "prompt", text: trimmed }];

    if (trimmed === "clear") {
      setLines(INITIAL_LINES);
      return;
    }

    const fn = COMMANDS[trimmed];
    if (fn) {
      setLines([...newLines, ...fn()]);
    } else if (trimmed) {
      setLines([
        ...newLines,
        { type: "output", text: `command not found: ${trimmed}. Try 'help'.` },
      ]);
    }
  };

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines]);

  return (
    <section id="terminal">
      <div className="container">
        <div className="section-eyebrow">// interactive terminal</div>
        <h2 className="section-title">Ask Me Anything</h2>
        <div className="section-divider" />

        <div className="terminal-wrapper">
          <div className="terminal">
            {/* Chrome */}
            <div className="terminal-chrome">
              <div className="terminal-chrome-dot" />
              <div className="terminal-chrome-dot" />
              <div className="terminal-chrome-dot" />
              <span className="terminal-title">rohan@dev ~</span>
            </div>

            {/* Body */}
            <div className="terminal-body" ref={bodyRef} role="log" aria-live="polite" aria-label="Terminal output">
              {lines.map((line, i) => {
                if (line.type === "prompt") {
                  return (
                    <div key={i} className="terminal-line">
                      <span className="terminal-prompt">rohan@dev ~ $ </span>
                      <span className="terminal-cmd">{line.text}</span>
                    </div>
                  );
                }
                return (
                  <div
                    key={i}
                    className={`terminal-line terminal-output ${line.type.split(" ").slice(1).join(" ")}`}
                  >
                    {line.text}
                  </div>
                );
              })}
              <div className="terminal-line">
                <span className="terminal-prompt">rohan@dev ~ $ </span>
                <span className="terminal-cursor" aria-hidden="true" />
              </div>
            </div>

            {/* Quick commands */}
            <div className="terminal-commands" role="group" aria-label="Quick commands">
              {Object.keys(COMMANDS).map((cmd) => (
                <button
                  key={cmd}
                  className="terminal-cmd-btn"
                  onClick={() => runCommand(cmd)}
                  aria-label={`Run ${cmd} command`}
                >
                  $ {cmd}
                </button>
              ))}
              <button
                className="terminal-cmd-btn"
                style={{ borderColor: "rgba(255,107,107,0.3)", color: "#ff6b6b" }}
                onClick={() => {
                  setLines(INITIAL_LINES);
                }}
                aria-label="Clear terminal"
              >
                $ clear
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

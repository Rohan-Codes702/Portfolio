import { tokenizePython } from "../utils/highlightPython.js";

export default function CodeSnippet({ code, lang = "python" }) {
  // Only a Python tokenizer is implemented (matches the original content's
  // snippet_lang values). Anything else falls back to plain text.
  const tokens = lang === "python" ? tokenizePython(code) : [{ text: code, cls: null }];

  return (
    <details style={{ marginTop: "12px", textAlign: "left" }}>
      <summary style={{ cursor: "pointer" }}>Show code snippet</summary>
      <pre
        className="codehilite"
        style={{
          overflow: "auto",
          padding: "12px",
          background: "var(--bg-tertiary)",
          borderRadius: "8px",
          marginTop: "8px",
        }}
      >
        <code>
          {tokens.map((t, i) =>
            t.cls ? (
              <span key={i} className={t.cls}>
                {t.text}
              </span>
            ) : (
              <span key={i}>{t.text}</span>
            )
          )}
        </code>
      </pre>
    </details>
  );
}

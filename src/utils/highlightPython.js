// Very small, dependency-free Python token highlighter.
// The original Flask app rendered snippets with Pygments on the server
// (see app.py / portfolio/content.py `snippet` + `snippet_lang`). This is a
// lightweight client-side approximation used to keep the "Show code
// snippet" feature working without a server-side highlighting dependency.

const KEYWORDS = new Set([
  "False", "None", "True", "and", "as", "assert", "async", "await",
  "break", "class", "continue", "def", "del", "elif", "else", "except",
  "finally", "for", "from", "global", "if", "import", "in", "is",
  "lambda", "nonlocal", "not", "or", "pass", "raise", "return", "try",
  "while", "with", "yield",
]);

const BUILTINS = new Set([
  "print", "len", "range", "int", "str", "float", "list", "dict", "set",
  "tuple", "bool", "open", "type", "isinstance", "super", "self",
]);

// Token pattern: comments, strings (single/double/triple), numbers,
// identifiers, and everything else falls through as plain text.
const TOKEN_RE =
  /(#.*$)|('''[\s\S]*?'''|"""[\s\S]*?"""|'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|(\b\d+\.?\d*\b)|([A-Za-z_][A-Za-z0-9_]*)/gm;

/**
 * Tokenizes a snippet of Python source into an array of
 * { text, cls } segments ready to render as <span className={cls}>.
 */
export function tokenizePython(code) {
  const tokens = [];
  let lastIndex = 0;
  let match;
  TOKEN_RE.lastIndex = 0;

  while ((match = TOKEN_RE.exec(code)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ text: code.slice(lastIndex, match.index), cls: null });
    }
    const [full, comment, string, number, ident] = match;
    if (comment) {
      tokens.push({ text: comment, cls: "c1" });
    } else if (string) {
      tokens.push({ text: string, cls: "s2" });
    } else if (number) {
      tokens.push({ text: number, cls: "mi" });
    } else if (ident) {
      if (KEYWORDS.has(ident)) tokens.push({ text: ident, cls: "k" });
      else if (BUILTINS.has(ident)) tokens.push({ text: ident, cls: "nb" });
      else tokens.push({ text: ident, cls: "n" });
    } else {
      tokens.push({ text: full, cls: null });
    }
    lastIndex = TOKEN_RE.lastIndex;
  }
  if (lastIndex < code.length) {
    tokens.push({ text: code.slice(lastIndex), cls: null });
  }
  return tokens;
}

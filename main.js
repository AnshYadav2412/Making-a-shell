// Operators, longest first. A real tokenizer must find these without spaces around them.
const OPS = ["<<-", "&&", "||", ">>", "<<", ">&", "<&", "|", "&", ";", "<", ">"];

// Split one command line. Return {toks, err}; err is "" on success, or
// "unterminated quote" / "trailing backslash".
// A token is {kind, text, quoted}: kind "w" word, "o" operator, "n" IO number.
function tokenize(line) {
  // TODO: replace this space split with a character-by-character walk that handles
  // quotes, backslashes, operators, IO numbers and comments.
  const toks = line.split(/[ \t]+/).filter(function (w) { return w !== ""; }).map(function (w) {
    return { kind: "w", text: w, quoted: false };
  });
  return { toks: toks, err: "" };
}

function fmtTok(t) {
  if (t.kind === "w") return "[" + t.text + "]";
  if (t.kind === "o") return "(" + t.text + ")";
  return "{" + t.text + "}";
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const out = [];
for (const line of lines) {
  if (line === "") continue;
  const r = tokenize(line);
  if (r.err) out.push("ERR " + r.err);
  else if (r.toks.length > 0) out.push(r.toks.map(fmtTok).join(" "));
}
if (out.length > 0) console.log(out.join("\n"));

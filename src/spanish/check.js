// Comparing a typed Spanish answer with an AQA headword.
// Tolerates case, punctuation, optional words in brackets and listed alternatives;
// reports whether accents (not ñ, which is a separate letter) were the only slip.

const foldAccents = (text) => {
  const guarded = String(text || "").replace(/ñ/g, "\u0001");
  return guarded
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\u0001/g, "ñ");
};

const normalise = (text, accents) => {
  let s = String(text || "").toLowerCase();
  if (!accents) s = foldAccents(s);
  return s
    .replace(/[^a-záéíóúüñ0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
};

// Build every form a learner could reasonably type for a headword.
// "(a) mí" -> "a mí", "mí"; "compra(s)" -> "compra", "compras";
// "abrir; abrirse" -> both; "pasarlo bien/mal" -> "pasarlo bien", "pasarlo mal";
// "(aux) … abierto; abierto" -> "abierto".
const expandVariants = (headword) => {
  const forms = new Set();
  const walk = (text) => {
    const match = text.match(/\(([^)]*)\)/);
    if (!match) {
      forms.add(text);
      return;
    }
    const inner = match[1].trim();
    const before = text.slice(0, match.index);
    const after = text.slice(match.index + match[0].length);
    walk(`${before} ${after}`);
    if (/^(s|es|a|o|as|os)$/i.test(inner)) {
      walk(`${before}${inner}${after}`);
    } else {
      walk(`${before}${inner} ${after}`);
      walk(`${before}${inner}${after}`);
    }
  };
  walk(String(headword || ""));

  const variants = new Set();
  // Accept the headword exactly as printed, minus punctuation (e.g. "compra(s)").
  variants.add(String(headword || "").replace(/…/g, " "));
  forms.forEach((form) => {
    const cleaned = form.replace(/…/g, " ").replace(/\s+/g, " ").trim();
    if (!cleaned) return;
    variants.add(cleaned);
    cleaned.split(/[;|]/).forEach((part) => {
      const alt = part.trim();
      if (!alt) return;
      variants.add(alt);
      const tokens = alt.split(/\s+/);
      if (tokens.some((token) => token.includes("/"))) {
        const pieces = alt.split("/");
        // "medioambiente/medio ambiente": two whole alternatives, not a shared suffix.
        if (pieces.length === 2 && !pieces[0].trim().includes(" ")) {
          variants.add(pieces[0].trim());
          variants.add(pieces[1].trim());
        }
        let combos = [""];
        tokens.forEach((token) => {
          const options = token.split("/").filter(Boolean);
          combos = combos.flatMap((prefix) => options.map((option) => (prefix ? `${prefix} ${option}` : option)));
        });
        combos.forEach((combo) => variants.add(combo));
      }
    });
  });
  return [...variants];
};

const editDistance = (a, b) => {
  if (a === b) return 0;
  const cols = b.length + 1;
  let prev = Array.from({ length: cols }, (_, j) => j);
  for (let i = 1; i <= a.length; i += 1) {
    const cur = [i];
    for (let j = 1; j < cols; j += 1) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[cols - 1];
};

/**
 * @returns {{ verdict: "empty" | "exact" | "accent" | "close" | "wrong" }}
 */
export function checkSpanish(attempt, headword) {
  const raw = String(attempt || "").trim();
  const typed = normalise(raw, true);
  if (!typed) return { verdict: "empty" };

  const candidates = expandVariants(headword)
    .map((form) => ({ exact: normalise(form, true), loose: normalise(form, false) }))
    .filter((form) => form.exact);

  if (candidates.some((form) => form.exact === typed)) return { verdict: "exact" };

  const typedLoose = normalise(raw, false);
  if (candidates.some((form) => form.loose === typedLoose)) return { verdict: "accent" };

  const near = candidates.some(
    (form) => Math.min(typedLoose.length, form.loose.length) >= 4 && editDistance(typedLoose, form.loose) === 1
  );
  if (near) return { verdict: "close" };

  return { verdict: "wrong" };
}

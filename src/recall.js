const normaliseWord = (word) =>
  word
    .toLowerCase()
    .replace(/[\u2018\u2019']/g, "")
    .replace(/[^a-z0-9]/g, "");

/**
 * Compare a typed attempt with the real quotation.
 * Returns the quotation's words in order, each flagged as matched or missed,
 * plus a count so the drill can show how much was actually produced.
 */
export function compareRecall(attempt, quote) {
  const shown = String(quote || "")
    .split(/\s+/)
    .filter(Boolean);
  const keys = shown.map(normaliseWord);
  const target = keys.filter(Boolean);
  const said = String(attempt || "")
    .split(/\s+/)
    .map(normaliseWord)
    .filter(Boolean);

  const rows = target.length;
  const cols = said.length;
  const table = Array.from({ length: rows + 1 }, () => new Uint16Array(cols + 1));

  for (let i = rows - 1; i >= 0; i -= 1) {
    for (let j = cols - 1; j >= 0; j -= 1) {
      table[i][j] =
        target[i] === said[j]
          ? table[i + 1][j + 1] + 1
          : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }

  const matched = new Array(rows).fill(false);
  let i = 0;
  let j = 0;
  while (i < rows && j < cols) {
    if (target[i] === said[j] && table[i][j] === table[i + 1][j + 1] + 1) {
      matched[i] = true;
      i += 1;
      j += 1;
    } else if (table[i + 1][j] >= table[i][j + 1]) {
      i += 1;
    } else {
      j += 1;
    }
  }

  let wordIndex = 0;
  const tokens = shown.map((text, index) => {
    if (!keys[index]) return { text, word: false, matched: false };
    const hit = matched[wordIndex];
    wordIndex += 1;
    return { text, word: true, matched: hit };
  });

  const hits = matched.filter(Boolean).length;

  return {
    tokens,
    hits,
    total: rows,
    pct: rows ? Math.round((hits / rows) * 100) : 0,
  };
}

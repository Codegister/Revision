import macbeth from "./texts/macbeth.js";
import christmasCarol from "./texts/christmas-carol.js";
import inspectorCalls from "./texts/inspector-calls.js";
import loveAndRelationships from "./texts/love-and-relationships.js";

export const papers = [
  {
    id: "paper1",
    label: "Paper 1",
    title: "Shakespeare & the 19th-century novel",
    time: "1h 45m · 40% of the GCSE",
    blurb:
      "Two closed-book essays: one on Macbeth, one on A Christmas Carol. Nothing can be looked up, so the quotations have to be in your head.",
  },
  {
    id: "paper2",
    label: "Paper 2",
    title: "Modern texts & poetry",
    time: "2h 15m · 60% of the GCSE",
    blurb:
      "An essay on An Inspector Calls, a comparison of two poems from your Love and Relationships cluster, and two unseen poems.",
  },
];

export const texts = [macbeth, christmasCarol, inspectorCalls, loveAndRelationships];

export const allQuotes = texts.flatMap((t) =>
  t.quotes.map((q) => ({
    ...q,
    textId: t.id,
    textTitle: t.title,
    author: t.author,
    paper: t.paper,
    group: q.group || null,
  }))
);

export const quotesForText = (id) => allQuotes.filter((q) => q.textId === id);

export const textById = (id) => texts.find((t) => t.id === id);

export const sourceLine = (quote) => {
  const parts = [];
  if (quote.group) parts.push(quote.group);
  if (quote.place) parts.push(quote.place);
  return parts.join(" · ");
};

export const THEMES = [...new Set(allQuotes.flatMap((q) => q.themes || []))].sort();

import { CS_PAPERS, CS_TOPIC_GROUPS, CS_TOPIC_ORDER, CS_TOPICS } from "./spec.js";
import { P1_CARDS } from "./p1-cards.js";
import { P1_QUIZ } from "./p1-quiz.js";
import { P2_CARDS } from "./p2-cards.js";
import { P2_QUIZ } from "./p2-quiz.js";

export { CS_PAPERS, CS_TOPIC_GROUPS, CS_TOPICS, CS_TOPIC_ORDER };

const pad = (n) => String(n).padStart(3, "0");

const topicBase = (topic) => {
  const meta = CS_TOPICS[topic];
  if (!meta) throw new Error(`Unknown Computer Science topic: ${topic}`);
  return {
    paper: meta.paper,
    module: meta.module,
    topic,
    code: meta.code,
    topicTitle: meta.title,
    short: meta.short,
  };
};

export const csCards = [...P1_CARDS, ...P2_CARDS].map(([topic, front, back], index) => ({
  id: `cs-c-${pad(index + 1)}`,
  ...topicBase(topic),
  front,
  back,
}));

export const csQuestions = [...P1_QUIZ, ...P2_QUIZ].map(([topic, q, answer, distractors, why], index) => ({
  id: `cs-q-${pad(index + 1)}`,
  ...topicBase(topic),
  q,
  answer,
  distractors,
  options: [answer, ...distractors],
  why,
}));

const DECK_META = (() => {
  const meta = {
    all: { id: "all", label: "Everything" },
    paper1: { id: "paper1", label: "Paper 1 · Computer systems" },
    paper2: { id: "paper2", label: "Paper 2 · Computational thinking, algorithms and programming" },
  };
  CS_TOPIC_ORDER.forEach((topic) => {
    const info = CS_TOPICS[topic];
    meta[topic] = { id: topic, label: `${info.code} · ${info.short}` };
  });
  return meta;
})();

export const csDeckMeta = (id) => DECK_META[id] || DECK_META.all;

export const csDeckId = (id) => csDeckMeta(id).id;

const inDeck = (item, deckId) => {
  if (deckId === "all") return true;
  if (deckId === "paper1" || deckId === "paper2") return item.paper === deckId;
  return item.topic === deckId;
};

const cache = { cards: new Map(), quiz: new Map() };

const sourceFor = (kind) => (kind === "quiz" ? csQuestions : csCards);

export const csDeck = (kind, id) => {
  const key = kind === "quiz" ? "quiz" : "cards";
  const deckId = csDeckId(id);
  if (!cache[key].has(deckId)) {
    cache[key].set(
      deckId,
      sourceFor(key).filter((item) => inDeck(item, deckId))
    );
  }
  return cache[key].get(deckId);
};

export const csDeckCount = (id, kind = "cards") => csDeck(kind, id).length;

export const csTotals = {
  cards: csCards.length,
  quiz: csQuestions.length,
  all: csCards.length + csQuestions.length,
  paper1Cards: csCards.filter((c) => c.paper === "paper1").length,
  paper1Quiz: csQuestions.filter((q) => q.paper === "paper1").length,
  paper2Cards: csCards.filter((c) => c.paper === "paper2").length,
  paper2Quiz: csQuestions.filter((q) => q.paper === "paper2").length,
};

export const csPaperTotals = (paperId) => {
  const cards = csCards.filter((c) => c.paper === paperId).length;
  const quiz = csQuestions.filter((q) => q.paper === paperId).length;
  return { cards, quiz, all: cards + quiz };
};

export const csTopicTotals = (topic) => ({
  cards: csCards.filter((c) => c.topic === topic).length,
  quiz: csQuestions.filter((q) => q.topic === topic).length,
});

export const formatCount = (value) => Number(value).toLocaleString("en-GB");

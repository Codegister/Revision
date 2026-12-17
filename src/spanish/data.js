import { RAW } from "./vocab.js";

// Short labels for the part-of-speech codes AQA uses in the vocabulary list.
export const POS_LABELS = {
  adj: "adjective",
  "adj/adv": "adjective / adverb",
  adv: "adverb",
  conj: "conjunction",
  det: "determiner",
  intj: "interjection",
  mwp: "phrase",
  "n (f)": "noun (f)",
  "n (f)/(fpl)": "noun (f)",
  "n (fpl)": "noun (f pl)",
  "n (m)": "noun (m)",
  "n (m)/adj": "noun (m) / adjective",
  "n (m/f)": "noun (m/f)",
  "n (mpl)": "noun (m pl)",
  num: "number",
  prep: "preposition",
  pron: "pronoun",
  v: "verb",
  "v/adj": "verb / adjective",
};

// AQA GCSE Spanish (8692), section 3.1 Themes.
export const SPANISH_THEMES = [
  {
    id: "theme-1",
    label: "Theme 1",
    title: "People and lifestyle",
    blurb: "Identity, health and education: how people describe themselves, live and learn.",
    topics: ["identity", "health", "education"],
  },
  {
    id: "theme-2",
    label: "Theme 2",
    title: "Popular culture",
    blurb: "Free time, festivals and fame: what people enjoy, celebrate and follow.",
    topics: ["freetime", "customs", "celebrity"],
  },
  {
    id: "theme-3",
    label: "Theme 3",
    title: "Communication and the world around us",
    blurb: "Travel, technology and the environment: the wider world and how people talk about it.",
    topics: ["travel", "media", "environment"],
  },
];

export const SPANISH_TOPICS = {
  gen: {
    label: "General vocabulary",
    short: "General",
    theme: null,
    blurb: "Core words and grammar items that AQA classes as General — they can turn up in any topic.",
  },
  cult: {
    label: "Cultural items",
    short: "Cultural items",
    theme: null,
    blurb: "Places, festivals and traditions named in the specification.",
  },
  identity: {
    label: "Identity and relationships with others",
    short: "Identity",
    theme: "theme-1",
    blurb: "Family, friends, relationships and describing people.",
  },
  health: {
    label: "Healthy living and lifestyle",
    short: "Healthy living",
    theme: "theme-1",
    blurb: "Body, food, sport, illness and healthy routines.",
  },
  education: {
    label: "Education and work",
    short: "Education & work",
    theme: "theme-1",
    blurb: "School, subjects, rules, jobs and future plans.",
  },
  freetime: {
    label: "Free time activities",
    short: "Free time",
    theme: "theme-2",
    blurb: "Hobbies, sport, music, screen time and going out.",
  },
  customs: {
    label: "Customs, festivals and celebrations",
    short: "Festivals & customs",
    theme: "theme-2",
    blurb: "Festivals, celebrations, food and traditions in Spain and Latin America.",
  },
  celebrity: {
    label: "Celebrity culture",
    short: "Celebrity",
    theme: "theme-2",
    blurb: "Famous people, fame, role models and the media around them.",
  },
  travel: {
    label: "Travel and tourism",
    short: "Travel",
    theme: "theme-3",
    blurb: "Holidays, transport, accommodation, directions and places of interest.",
  },
  media: {
    label: "Media and technology",
    short: "Media & tech",
    theme: "theme-3",
    blurb: "Phones, computers, the internet, social media and technology.",
  },
  environment: {
    label: "Environment and where people live",
    short: "Environment",
    theme: "theme-3",
    blurb: "Where people live, local areas, nature, weather and environmental problems.",
  },
};

export const SPANISH_DECK_GROUPS = [
  { label: "Everything", ids: ["all", "higher-only", "both"] },
  { label: "Themes", ids: ["theme-1", "theme-2", "theme-3"] },
  {
    label: "Topics",
    ids: ["identity", "health", "education", "freetime", "customs", "celebrity", "travel", "media", "environment"],
  },
  { label: "Also on the list", ids: ["general", "cultural"] },
];

const searchFold = (text) =>
  String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

/** The English cue for typed recall: the first gloss, without the "(to)" verb marker. */
export const shortEnglish = (en) => {
  const first = String(en || "").split("|")[0].replace(/\s+/g, " ").trim();
  const trimmed = first.replace(/^\(to\)\s*/i, "").trim();
  return trimmed || first || String(en || "");
};

export const vocab = RAW.map(([es, en, pos, tier, topics], index) => ({
  id: `es-${String(index + 1).padStart(4, "0")}`,
  es,
  en,
  prompt: shortEnglish(en),
  pos,
  posLabel: POS_LABELS[pos] || pos,
  higherOnly: tier === "H",
  tierLabel: tier === "H" ? "Higher only" : "Both tiers",
  topics: topics.split(" "),
  search: searchFold(`${es} ${en}`),
}));

const DECK_META = (() => {
  const meta = {
    all: { id: "all", label: "Every word", blurb: "The complete AQA Higher tier vocabulary list." },
    "higher-only": {
      id: "higher-only",
      label: "Higher only (H)",
      blurb: "The extra words AQA expects at Higher tier and not at Foundation.",
    },
    both: {
      id: "both",
      label: "Both tiers (F/H)",
      blurb: "Foundation-level words that still appear on Higher tier papers.",
    },
    general: { ...SPANISH_TOPICS.gen, id: "general" },
    cultural: { ...SPANISH_TOPICS.cult, id: "cultural" },
  };
  meta.gen = meta.general;
  meta.cult = meta.cultural;
  SPANISH_THEMES.forEach((theme) => {
    meta[theme.id] = { id: theme.id, label: `${theme.label} · ${theme.title}`, blurb: theme.blurb };
  });
  Object.entries(SPANISH_TOPICS).forEach(([id, topic]) => {
    if (id !== "gen" && id !== "cult") meta[id] = { id, label: topic.label, blurb: topic.blurb };
  });
  return meta;
})();

export const spanishDeckMeta = (id) => DECK_META[id] || DECK_META.all;

const inDeck = (entry, id) => {
  if (id === "all") return true;
  if (id === "higher-only") return entry.higherOnly;
  if (id === "both") return !entry.higherOnly;
  if (id === "general") return entry.topics.includes("gen");
  if (id === "cultural") return entry.topics.includes("cult");
  const theme = SPANISH_THEMES.find((t) => t.id === id);
  if (theme) return theme.topics.some((topic) => entry.topics.includes(topic));
  return entry.topics.includes(id);
};

const deckCache = new Map();

export const spanishDeck = (id) => {
  const key = spanishDeckMeta(id).id;
  if (!deckCache.has(key)) deckCache.set(key, vocab.filter((entry) => inDeck(entry, key)));
  return deckCache.get(key);
};

export const spanishDeckCount = (id) => spanishDeck(id).length;

/** 1750 -> "1,750" for display. */
export const formatCount = (value) => Number(value).toLocaleString("en-GB");

/** Topic chips for a word: its specific topics, or "General" when it has none. */
export const entryTopicLabels = (entry) => {
  const specific = entry.topics.filter((t) => t !== "gen");
  const list = specific.length ? specific : entry.topics;
  return list.map((t) => (SPANISH_TOPICS[t] ? SPANISH_TOPICS[t].short : t));
};

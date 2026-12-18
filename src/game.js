export const GAME_KEY = "inkwell.game.v1";
export const REST_DAYS_PER_WEEK = 2;
export const WEEK_GOAL = 5;
export const ROUND_SECONDS = 300;

export const LEVELS = [
  { xp: 0, title: "Ink Drop" },
  { xp: 80, title: "Apprentice Scribe" },
  { xp: 200, title: "Page Turner" },
  { xp: 380, title: "Quill Bearer" },
  { xp: 620, title: "Ink Weaver" },
  { xp: 920, title: "Storyteller" },
  { xp: 1280, title: "Lore Keeper" },
  { xp: 1700, title: "Wordsmith" },
  { xp: 2180, title: "Master Scribe" },
  { xp: 2720, title: "Tome Keeper" },
  { xp: 3320, title: "Grand Chronicler" },
  { xp: 3980, title: "Keeper of the Inkwell" },
];

export const COMPANION_STAGES = [
  { id: "drop", name: "Ink Drop", minLevel: 1 },
  { id: "blot", name: "Curious Blot", minLevel: 3 },
  { id: "scholar", name: "Little Scholar", minLevel: 5 },
  { id: "guardian", name: "Ink Guardian", minLevel: 8 },
];

export function companionStage(level) {
  let found = COMPANION_STAGES[0];
  COMPANION_STAGES.forEach((stage) => {
    if (level >= stage.minLevel) found = stage;
  });
  return found;
}

export function nextCompanionStage(level) {
  return COMPANION_STAGES.find((stage) => stage.minLevel > level) || null;
}

export function levelInfo(xp) {
  const total = Math.max(0, Math.floor(Number(xp) || 0));
  let index = 0;
  LEVELS.forEach((entry, i) => {
    if (total >= entry.xp) index = i;
  });
  const top = LEVELS.length - 1;
  if (index < top) {
    const cur = LEVELS[index];
    const next = LEVELS[index + 1];
    const span = next.xp - cur.xp;
    return {
      level: index + 1,
      title: cur.title,
      total,
      floor: cur.xp,
      ceiling: next.xp,
      progress: Math.min(1, Math.max(0, (total - cur.xp) / span)),
      toNext: next.xp - total,
      nextLevel: index + 2,
    };
  }
  const base = LEVELS[top].xp;
  const extra = Math.floor((total - base) / 1500);
  const floor = base + extra * 1500;
  return {
    level: LEVELS.length + extra,
    title: LEVELS[top].title,
    total,
    floor,
    ceiling: floor + 1500,
    progress: (total - floor) / 1500,
    toNext: floor + 1500 - total,
    nextLevel: LEVELS.length + extra + 1,
  };
}

/* ---------- dates ---------- */

const pad2 = (n) => String(n).padStart(2, "0");

export function dayKey(date = new Date()) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

function keyToDate(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function shiftDay(key, delta) {
  const d = keyToDate(key);
  d.setDate(d.getDate() + delta);
  return dayKey(d);
}

export function weekStartOf(key) {
  const d = keyToDate(key);
  const offset = (d.getDay() + 6) % 7; // Monday = 0
  d.setDate(d.getDate() - offset);
  return dayKey(d);
}

const WEEKDAY_LETTERS = ["M", "T", "W", "T", "F", "S", "S"];
const WEEKDAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function studiedOn(days, key) {
  const entry = days && days[key];
  return Boolean(entry && entry.answered > 0);
}

/**
 * Kind streak: two rest days per week (Monday to Sunday) keep the streak alive.
 * Missing a day never erases history. A day counts when at least one answer is given.
 */
export function streakInfo(days = {}, today = dayKey()) {
  const studiedKeys = Object.keys(days).filter((key) => studiedOn(days, key)).sort();
  const hasHistory = studiedKeys.length > 0;
  const studiedToday = studiedOn(days, today);
  const skipDays = new Set();
  let current = 0;

  if (hasHistory) {
    let cursor = studiedToday ? today : shiftDay(today, -1);
    const earliest = studiedKeys[0];
    const skipsPerWeek = {};
    let guard = 0;
    while (cursor >= earliest && guard < 5000) {
      guard += 1;
      if (studiedOn(days, cursor)) {
        current += 1;
        cursor = shiftDay(cursor, -1);
      } else {
        const wk = weekStartOf(cursor);
        const used = skipsPerWeek[wk] || 0;
        if (used >= REST_DAYS_PER_WEEK) break;
        skipsPerWeek[wk] = used + 1;
        skipDays.add(cursor);
        cursor = shiftDay(cursor, -1);
      }
    }
  }

  const weekStart = weekStartOf(today);
  const todayOffset = Math.round((keyToDate(today) - keyToDate(weekStart)) / 86400000);
  const week = [];
  for (let i = 0; i < 7; i += 1) {
    const key = shiftDay(weekStart, i);
    const done = studiedOn(days, key);
    let state;
    if (done) state = "done";
    else if (i === todayOffset) state = "today";
    else if (i < todayOffset) state = skipDays.has(key) ? "rest" : "missed";
    else state = "future";
    week.push({
      key,
      letter: WEEKDAY_LETTERS[i],
      name: WEEKDAY_NAMES[i],
      state,
      isToday: i === todayOffset,
    });
  }

  const weekCount = week.filter((d) => d.state === "done").length;
  const restUsed = week.filter((d) => d.state === "rest").length;
  return {
    current,
    hasHistory,
    studiedToday,
    week,
    weekCount,
    restUsed,
    restLeft: Math.max(0, REST_DAYS_PER_WEEK - restUsed),
  };
}

/* ---------- storage ---------- */

export function defaultGame() {
  return { xp: 0, days: {}, bestStreak: 0, sound: true, reminderTime: "17:00" };
}

export function loadGame() {
  try {
    const raw = window.localStorage.getItem(GAME_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (!parsed || typeof parsed !== "object") return defaultGame();
    const days = {};
    if (parsed.days && typeof parsed.days === "object") {
      Object.keys(parsed.days).forEach((key) => {
        const entry = parsed.days[key];
        if (/^\d{4}-\d{2}-\d{2}$/.test(key) && entry && typeof entry === "object") {
          days[key] = {
            answered: Math.max(0, Number(entry.answered) || 0),
            correct: Math.max(0, Number(entry.correct) || 0),
            xp: Math.max(0, Number(entry.xp) || 0),
          };
        }
      });
    }
    return {
      xp: Math.max(0, Number(parsed.xp) || 0),
      days,
      bestStreak: Math.max(0, Number(parsed.bestStreak) || 0),
      sound: parsed.sound !== false,
      reminderTime: /^\d{2}:\d{2}$/.test(parsed.reminderTime || "") ? parsed.reminderTime : "17:00",
    };
  } catch {
    return defaultGame();
  }
}

export function saveGame(game) {
  try {
    window.localStorage.setItem(GAME_KEY, JSON.stringify(game));
  } catch {
    /* storage unavailable: the game layer simply is not kept */
  }
}

/* ---------- scoring ---------- */

/**
 * Score one answer. Right answers earn 10 XP, plus 2 XP for each step of the
 * combo (up to 5 steps), plus 4 XP for turning a "learning" item into "known".
 * A wrong answer costs nothing and resets the combo.
 */
export function applyAnswer(game, { correct, wasLearning = false, combo = 0, now = new Date() }) {
  const before = levelInfo(game.xp);
  const comboNow = correct ? combo + 1 : 0;
  let gained = 0;
  if (correct) {
    gained = 10 + Math.min(Math.max(0, comboNow - 1), 5) * 2 + (wasLearning ? 4 : 0);
  }
  const today = dayKey(now);
  const prevDay = game.days[today] || { answered: 0, correct: 0, xp: 0 };
  const days = {
    ...game.days,
    [today]: {
      answered: prevDay.answered + 1,
      correct: prevDay.correct + (correct ? 1 : 0),
      xp: prevDay.xp + gained,
    },
  };
  const nextXp = game.xp + gained;
  const after = levelInfo(nextXp);
  const info = streakInfo(days, today);
  const nextGame = {
    ...game,
    xp: nextXp,
    days,
    bestStreak: Math.max(game.bestStreak || 0, info.current),
  };
  const stageBefore = companionStage(before.level);
  const stageAfter = companionStage(after.level);
  return {
    game: nextGame,
    result: {
      correct: Boolean(correct),
      gained,
      combo: comboNow,
      leveledUp: after.level > before.level,
      level: after.level,
      title: after.title,
      stageBefore: stageBefore.name,
      stageAfter: stageAfter.name,
      stageIdBefore: stageBefore.id,
      stageIdAfter: stageAfter.id,
      streak: info.current,
    },
  };
}

/* ---------- sound (made with Web Audio, no files) ---------- */

let audioCtx = null;

function getCtx() {
  if (typeof window === "undefined") return null;
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    return audioCtx;
  } catch {
    return null;
  }
}

function tone(ctx, freq, when, duration, type = "sine", volume = 0.06) {
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = ctx.currentTime + when;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.04);
  } catch {
    /* ignore audio errors */
  }
}

export function playCorrect(combo = 1, enabled = true) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const lift = Math.pow(2, Math.min(Math.max(0, combo - 1), 5) / 12);
  tone(ctx, 523.25 * lift, 0, 0.13, "triangle", 0.065);
  tone(ctx, 659.25 * lift, 0.075, 0.16, "triangle", 0.055);
  if (combo >= 3) tone(ctx, 783.99 * lift, 0.15, 0.2, "sine", 0.05);
  if (combo >= 5) tone(ctx, 1046.5 * lift, 0.22, 0.22, "sine", 0.045);
}

export function playWrong(enabled = true) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  tone(ctx, 246.94, 0, 0.14, "sine", 0.045);
  tone(ctx, 196, 0.1, 0.2, "sine", 0.04);
}

export function playLevelUp(enabled = true) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, i) => {
    tone(ctx, freq, i * 0.085, 0.24, "triangle", 0.055);
  });
  tone(ctx, 1567.98, 0.44, 0.4, "sine", 0.04);
}

export function playRoundDone(enabled = true) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  [783.99, 659.25, 783.99, 1046.5].forEach((freq, i) => {
    tone(ctx, freq, i * 0.12, 0.3, "sine", 0.05);
  });
}

export function playToggle(enabled = true) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  tone(ctx, 659.25, 0, 0.09, "sine", 0.04);
}

/* ---------- calendar reminder (.ics) ---------- */

export function buildReminderIcs(time = "17:00") {
  const [rawH, rawM] = String(time).split(":").map(Number);
  const hours = Number.isFinite(rawH) ? Math.min(23, Math.max(0, rawH)) : 17;
  const minutes = Number.isFinite(rawM) ? Math.min(59, Math.max(0, rawM)) : 0;
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, minutes, 0);
  if (start <= now) start.setDate(start.getDate() + 1);
  const local = (d) =>
    `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}T${pad2(d.getHours())}${pad2(d.getMinutes())}00`;
  const utc = (d) => `${d.toISOString().replace(/[-:]/g, "").split(".")[0]}Z`;
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Inkwell//GCSE Revision//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:inkwell-reminder-${pad2(hours)}${pad2(minutes)}@codegister.github.io`,
    `DTSTAMP:${utc(new Date())}`,
    `DTSTART:${local(start)}`,
    "DURATION:PT10M",
    "RRULE:FREQ=DAILY",
    "SUMMARY:Inkwell: 5-minute revision round",
    "DESCRIPTION:Open Inkwell and do one 5-minute round. https://codegister.github.io/Revision/",
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    "DESCRIPTION:Time for one Inkwell round?",
    "TRIGGER:PT0M",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n") + "\r\n";
}

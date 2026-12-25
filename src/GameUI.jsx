import { useState } from "react";
import Nib from "./Companion.jsx";
import { ROUND_SECONDS, buildReminderIcs, companionStage, nextCompanionStage } from "./game.js";

const WEEK_GOAL = 5;
const STATE_LABEL = {
  done: "studied",
  today: "today",
  rest: "rest day",
  missed: "no study",
  future: "upcoming",
};

export function idleLine(streak) {
  if (streak.studiedToday) return "Today is in the bag.";
  if (streak.current > 0) return "One round keeps us rolling.";
  if (streak.hasHistory) return "Welcome back. Fresh start.";
  return "One answer starts everything.";
}

export function WeekDots({ week, compact = false }) {
  return (
    <div
      className={`week-dots ${compact ? "compact" : ""}`.trim()}
      role="img"
      aria-label={`This week: ${week.filter((d) => d.state === "done").length} days studied. ${week
        .map((d) => `${d.name}: ${STATE_LABEL[d.state]}`)
        .join(", ")}.`}
    >
      {week.map((day) => (
        <span
          key={day.key}
          className={`week-dot ${day.state}${day.isToday ? " is-today" : ""}`}
          title={`${day.name}: ${STATE_LABEL[day.state]}`}
          aria-hidden="true"
        >
          {day.letter}
        </span>
      ))}
    </div>
  );
}

export function SidebarNib({ level, streak, reaction }) {
  const stage = companionStage(level.level);
  const line = reaction.line || idleLine(streak);
  return (
    <div className="side-nib">
      <div className="side-nib-top">
        <Nib level={level.level} mood={reaction.mood} size={46} />
        <div className="side-nib-copy">
          <p className="side-nib-name">
            Nib <span>· {stage.name}</span>
          </p>
          <p className="side-nib-line" aria-live="polite">
            {line}
          </p>
        </div>
      </div>
      <div className="side-nib-meter">
        <div className="side-nib-row">
          <span>Level {level.level}</span>
          <span>{level.toNext} XP to go</span>
        </div>
        <div className="xp-track">
          <i style={{ width: `${Math.round(level.progress * 100)}%` }} />
        </div>
      </div>
      <div className="side-nib-streak">
        <div className="side-nib-row">
          <span>{streak.current > 0 ? `${streak.current}-day streak` : "Start a streak"}</span>
          <span>{streak.restLeft} rest left</span>
        </div>
        <WeekDots week={streak.week} compact />
      </div>
    </div>
  );
}

export function TodayCard({ subject, game, level, streak, reaction, rescueCount = 0, onSoundToggle, onReminderTime }) {
  const isSpanish = subject === "spanish";
  const isCS = subject === "cs";
  const startHref = isSpanish
    ? "#/spanish/choice?round=1"
    : isCS
      ? "#/cs/quiz?round=1"
      : "#/cards?round=1";
  const altHref = isSpanish ? "#/spanish/drill" : isCS ? "#/cs/cards" : "#/recall";
  const altLabel = isCS || isSpanish ? "Flashcards" : "From memory";
  const rescueHref = isSpanish
    ? "#/spanish/choice?rescue=1"
    : isCS
      ? "#/cs/quiz?rescue=1"
      : "#/cards?rescue=1";
  const startSub = isSpanish
    ? "Multiple-choice vocab quiz"
    : isCS
      ? "Multiple-choice Computer Science quiz"
      : "Complete-the-line quote flashcards";
  const subjectLabel = isSpanish ? "Spanish" : isCS ? "Computer Science" : "English Literature";
  const nextStage = nextCompanionStage(level.level);
  const [reminderSaved, setReminderSaved] = useState(false);

  let headline;
  if (streak.studiedToday) headline = "Today is done. Anything extra is a bonus.";
  else if (streak.current > 0) headline = "Ready for today's five minutes?";
  else if (streak.hasHistory) headline = "Welcome back. A fresh streak starts today.";
  else headline = "Five minutes. That's the whole plan.";

  let line;
  if (reaction.line) line = reaction.line;
  else if (streak.studiedToday) line = "You've already studied today. I'm proud of that.";
  else if (!streak.hasHistory) line = "Hello, I'm Nib. Press start and we'll go together.";
  else if (streak.current > 0) line = "One round keeps our streak rolling.";
  else line = "No catch-up needed. One answer begins again.";

  const streakHeadline = streak.current > 0 ? `${streak.current}-day streak` : "No streak yet";
  const restNote =
    streak.restLeft > 0
      ? `${streak.restLeft} rest day${streak.restLeft === 1 ? "" : "s"} left this week`
      : "Rest days return Monday";
  const weekNote =
    streak.weekCount >= WEEK_GOAL
      ? `${streak.weekCount} days this week — goal done!`
      : `${streak.weekCount} of ${WEEK_GOAL} days this week`;

  const addReminder = () => {
    try {
      const ics = buildReminderIcs(game.reminderTime || "17:00");
      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "inkwell-reminder.ics";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 3000);
      setReminderSaved(true);
      window.setTimeout(() => setReminderSaved(false), 5000);
    } catch {
      /* downloads unavailable: ignore */
    }
  };

  return (
    <section
      className={`today-card${isSpanish ? " today-spanish" : ""}${isCS ? " today-cs" : ""}`}
      aria-label="Today's study"
    >
      <div className="today-top">
        <div className="today-nib">
          <Nib level={level.level} mood={reaction.mood} size={78} />
        </div>
        <div className="today-copy">
          <p className="eyebrow">Today · {subjectLabel}</p>
          <h2>{headline}</h2>
          <p className="today-line" aria-live="polite">
            {line}
          </p>
        </div>
        <div className="today-cta">
          <a className="btn today-start" href={startHref}>
            <span className="today-play" aria-hidden="true">
              ▶
            </span>
            Start a 5-minute round
          </a>
          <p className="today-sub">{startSub}</p>
          <div className="today-links">
            {rescueCount > 0 && (
              <a className="today-rescue" href={rescueHref}>
                Rescue {Math.min(rescueCount, 5)}
              </a>
            )}
            <a href={altHref}>{altLabel}</a>
            <button type="button" className="today-sound" onClick={onSoundToggle} aria-pressed={game.sound}>
              {game.sound ? "Sound on" : "Sound off"}
            </button>
          </div>
        </div>
      </div>

      <div className="today-bottom">
        <div className="today-block">
          <p className="today-label">Kind streak</p>
          <p className="today-strong">{streakHeadline}</p>
          <WeekDots week={streak.week} />
          <p className="today-note">
            {weekNote} · {restNote}
          </p>
        </div>

        <div className="today-block">
          <p className="today-label">
            Level {level.level} · {level.title}
          </p>
          <div
            className="xp-track"
            role="progressbar"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow={Math.round(level.progress * 100)}
            aria-label="Progress to next level"
          >
            <i style={{ width: `${Math.round(level.progress * 100)}%` }} />
          </div>
          <p className="today-note">
            {level.toNext} XP to level {level.nextLevel}
            {nextStage
              ? ` · Nib grows into ${nextStage.name} at level ${nextStage.minLevel}`
              : " · Nib is fully grown"}
          </p>
        </div>

        <div className="today-block today-remind">
          <p className="today-label">Daily phone reminder</p>
          <div className="remind-row">
            <label className="remind-time">
              <span className="sr-only">Reminder time</span>
              <input
                type="time"
                value={game.reminderTime || "17:00"}
                onChange={(event) => onReminderTime(event.target.value)}
              />
            </label>
            <button type="button" className="btn small outline" onClick={addReminder}>
              Add to calendar
            </button>
          </div>
          <p className="today-note">
            {reminderSaved
              ? "Calendar file downloaded. Open it to add the daily reminder."
              : "One tap adds a repeating reminder to your phone calendar."}
          </p>
        </div>
      </div>
    </section>
  );
}

export function GameHud({ game, level, streak, combo, reaction, round, onSoundToggle, onFinishRound, onExtendRound }) {
  const remaining = round ? round.remaining : 0;
  const pct = round ? Math.max(0, Math.min(1, remaining / ROUND_SECONDS)) : 0;
  const timeText = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, "0")}`;
  const line = reaction.line || idleLine(streak);

  return (
    <div className="game-hud" aria-label="Your progress">
      <div className="hud-inner">
        <div className="hud-nib">
          <Nib level={level.level} mood={reaction.mood} size={34} />
          <span className="hud-line" aria-live="polite">
            {line}
          </span>
        </div>

        <div className="hud-level">
          <span className="hud-lv">
            Lv {level.level}
            <span className="hud-title"> · {level.title}</span>
          </span>
          <span
            className="hud-xpbar"
            role="progressbar"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow={Math.round(level.progress * 100)}
            aria-label="Progress to next level"
          >
            <i style={{ width: `${Math.round(level.progress * 100)}%` }} />
          </span>
          {reaction.gained > 0 && (
            <span key={reaction.id} className="hud-gain" aria-hidden="true">
              +{reaction.gained} XP
            </span>
          )}
        </div>

        <div className="hud-right">
          {combo >= 2 && (
            <span className="hud-pill hud-combo" aria-label={`${combo} in a row`}>
              <span className="hud-combo-x">×{combo}</span>
              <span className="hud-combo-word"> combo</span>
            </span>
          )}
          {streak.current > 0 && (
            <span className="hud-pill hud-streak" title={`Kind streak: ${streak.current} days`}>
              <span className="hud-streak-word">streak </span>
              <strong>{streak.current}</strong>
            </span>
          )}
          {round && (
            <span
              className="hud-timer"
              style={{ "--pct": String(pct) }}
              role="timer"
              aria-label={`${timeText} left`}
              title="Time left"
            >
              <span>{round.done ? "0:00" : timeText}</span>
            </span>
          )}
          <button
            type="button"
            className={`hud-btn hud-sound${game.sound ? " on" : ""}`}
            onClick={onSoundToggle}
            aria-pressed={game.sound}
            aria-label={game.sound ? "Turn sound off" : "Turn sound on"}
            title={game.sound ? "Sound on" : "Sound off"}
          >
            ♪
          </button>
          {round && (
            <button type="button" className="hud-btn hud-finish" onClick={onFinishRound}>
              Finish
            </button>
          )}
        </div>
      </div>

      {round && round.done && (
        <div className="hud-done" role="status">
          <div className="hud-done-copy">
            <strong>
              {round.phase <= 5 ? "5 minutes done!" : `${round.phase} minutes done — great session.`}
            </strong>
            <span>
              {round.stats.answered > 0
                ? `+${round.stats.xp} XP · ${round.stats.answered} answer${
                    round.stats.answered === 1 ? "" : "s"
                  }${round.stats.correct ? ` · ${round.stats.correct} right` : ""}. ${
                    round.phase <= 5
                      ? "Keep going or stop here — both count."
                      : "Stop here, or carry on if you're in flow."
                  }`
                : "No answers yet this round. Try one question before you go?"}
            </span>
          </div>
          <div className="hud-done-actions">
            <button type="button" className="btn small" onClick={onFinishRound}>
              Finish round
            </button>
            <button type="button" className="btn outline small" onClick={onExtendRound}>
              5 more minutes
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const CONFETTI_COLORS = ["#8a2333", "#1f4f53", "#a9812c", "#a34a1e", "#3f6b4c"];

export function Confetti({ burst }) {
  if (!burst) return null;
  const count = burst.big ? 34 : 18;
  const pieces = Array.from({ length: count }, (_, i) => {
    const angle = (Math.PI * (i + 0.5)) / count;
    const dist = 80 + Math.random() * 150;
    const side = i % 2 === 0 ? 1 : -1;
    return {
      dx: Math.round(Math.cos(angle) * dist * side),
      dy: Math.round(-(40 + Math.random() * 120)),
      rot: Math.round((Math.random() - 0.5) * 720),
      delay: Math.round(Math.random() * 90),
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      w: 5 + Math.round(Math.random() * 5),
      h: 8 + Math.round(Math.random() * 6),
      round: i % 4 === 0,
    };
  });
  return (
    <div className="confetti-layer" aria-hidden="true" key={burst.id}>
      {pieces.map((piece, i) => (
        <i
          key={i}
          className="confetti-piece"
          style={{
            "--dx": `${piece.dx}px`,
            "--dy": `${piece.dy}px`,
            "--rot": `${piece.rot}deg`,
            "--delay": `${piece.delay}ms`,
            "--color": piece.color,
            width: `${piece.w}px`,
            height: `${piece.h}px`,
            borderRadius: piece.round ? "50%" : "1px",
          }}
        />
      ))}
    </div>
  );
}

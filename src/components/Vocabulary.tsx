"use client";
import { useState, useEffect, useRef } from "react";
import {
  Volume2,
  ArrowRight,
  Search,
  RotateCcw,
  Check,
  BookOpen,
} from "lucide-react";
import { terms, schedule, type Review } from "@/data/terms";
import type { Lang } from "@/data/i18n";

import { foundationWords } from "@/data/foundationWords";
import { foundations } from "@/data/foundations";
type Term = (typeof terms)[number];
export function Vocabulary({
  lang,
  user,
}: {
  lang: Lang;
  user: string | null;
}) {
  const t = (en: string, vi: string) => (lang === "vi" ? vi : en);
  const key = "ddia-words-v1:" + (user ?? "guest");
  const [history, setHistory] = useState<Record<string, Review>>({});
  const [now, setNow] = useState(0);
  const [warning, setWarning] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [query, setQuery] = useState("");
  const [chapter, setChapter] = useState(0);
  const [queue, setQueue] = useState<Term[]>([]);
  const [answer, setAnswer] = useState("");
  const [shown, setShown] = useState(false);
  const [count, setCount] = useState(0);
  const [selected, select] = useState("");
  useEffect(() => {
    try {
      setHistory(JSON.parse(localStorage.getItem(key) ?? "{}") ?? {});
    } catch {
      setWarning(true);
    }
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 30000);
    return () => {
      clearInterval(timer);
      window.speechSynthesis?.cancel();
    };
  }, [key]);
  const list = terms.filter(([c]) => !chapter || chapter === c);
  const due = list
    .filter(([, word]) => history[word]?.due <= now)
    .sort((a, b) => history[a[1]].due - history[b[1]].due);
  const fresh = list.filter(([, word]) => !history[word]);
  const current = queue[0];
  const prompt = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!shown && current) prompt.current?.focus({ preventScroll: true });
  }, [current, prompt, shown]);
  const norm = (s: string) =>
    s
      .trim()
      .toLowerCase()
      .replace(/[-\s]+/g, " ");
  const matches = list.filter((row) =>
    norm(
      [
        ...row.slice(1, 4),
        foundationWords[row[1]]?.meaning,
        foundationWords[row[1]]?.number,
      ].join(" "),
    ).includes(norm(query)),
  );
  function start(items: Term[]) {
    setCount(items.length);
    setQueue(items);
    setShown(false);
    setAnswer("");
    window.scrollTo(0, 0);
  }
  function grade(known: boolean) {
    const word = current[1],
      time = Date.now();
    const next = {
      ...history,
      [word]: schedule(history[word]?.level ?? 0, known, time),
    };
    setHistory(next);
    setNow(time);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      setWarning(true);
    }
    setQueue(queue.slice(1));
    setShown(false);
    setAnswer("");
  }
  function play(word: string) {
    if (!window.speechSynthesis) {
      setAudioError(true);
      return;
    }
    speechSynthesis.cancel();
    setAudioError(false);
    const u = new SpeechSynthesisUtterance(word);
    u.lang = "en-US";
    u.rate = 0.85;
    u.onerror = (e) => {
      if (!["interrupted", "canceled"].includes(e.error)) setAudioError(true);
    };
    speechSynthesis.speak(u);
  }
  const audio = (word: string) => (
    <button
      aria-label={t("Listen to ", "Nghe ") + word}
      onClick={() => play(word)}
      className="listen"
    >
      <Volume2 size={18} />
    </button>
  );
  const context = ([word, definition, example]: string[]) => (
    <>
      <p>{definition}</p>
      {foundationWords[word] && (
        <>
          <p lang="vi">{foundationWords[word].meaning}</p>
          <small>
            {t("Lesson", "Bài")} {foundationWords[word].number} · PDF{" "}
            {t("pp.", "tr.")} {foundations[foundationWords[word].number].pages}
          </small>
        </>
      )}
      <blockquote>{example}</blockquote>
    </>
  );
  const details = ([, word, vi, definition, example]: Term) => (
    <div className="definition">
      <h3>
        {word} {audio(word)}
      </h3>
      <b>{vi}</b>
      {context([word, definition, example])}
    </div>
  );
  return (
    <main className="words">
      <div className="word-head">
        <h1>{t("Technical vocabulary", "Từ vựng chuyên ngành")}</h1>
        <p>
          {t(
            "Recall the English term, check it in context and review it at increasing intervals.",
            "Nhớ lại từ tiếng Anh, kiểm tra cách dùng trong câu và ôn theo khoảng cách tăng dần.",
          )}
        </p>
      </div>
      {warning && (
        <p role="alert">
          {t(
            "Storage unavailable. Changes may be lost.",
            "Không thể lưu lịch ôn trên trình duyệt.",
          )}
        </p>
      )}
      {audioError && (
        <p role="status">
          {t(
            "English audio is unavailable on this device.",
            "Thiết bị này chưa hỗ trợ giọng đọc tiếng Anh.",
          )}
        </p>
      )}
      {current ? (
        <section className="practice m3-card">
          <div className="flex justify-between text-sm">
            <span>
              {t("Practice", "Luyện tập")} · {count - queue.length + 1}/{count}
            </span>
            <button onClick={() => start([])}>
              {t("End session", "Dừng học")}
            </button>
          </div>
          <h2>{current[2]}</h2>
          <p>{current[4].replace(new RegExp(current[1], "i"), "________")}</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setShown(true);
            }}
          >
            <input
              ref={prompt}
              aria-label="English"
              value={answer}
              autoComplete="off"
              spellCheck={false}
              onChange={(e) => setAnswer(e.target.value)}
              disabled={shown}
              placeholder={t("Type the English term", "Nhập từ tiếng Anh")}
            />
            {!shown && (
              <button className="primary">
                {answer.trim()
                  ? t("Check", "Kiểm tra")
                  : t("Reveal", "Xem đáp án")}
              </button>
            )}
          </form>
          {shown && (
            <>
              <b role="status">
                {norm(answer) === norm(current[1])
                  ? t("Correct", "Chính xác")
                  : t(
                      "Compare with the term below",
                      "Đối chiếu với từ bên dưới",
                    )}
              </b>
              {details(current)}
              <div className="flex gap-3 flex-wrap">
                <button className="secondary" onClick={() => grade(false)}>
                  <RotateCcw size={16} />
                  {t("Again in 10 min", "Ôn sau 10 phút")}
                </button>
                <button className="primary" onClick={() => grade(true)}>
                  <Check size={16} />
                  {t("Remembered", "Đã nhớ")} ·{" "}
                  {schedule(history[current[1]]?.level ?? 0, true, 0).due /
                    86400000}{" "}
                  {t("day(s)", "ngày")}
                </button>
              </div>
            </>
          )}
        </section>
      ) : (
        <>
          {count > 0 && (
            <p role="status">
              {t(
                "Session complete. Terms reviewed",
                "Đã hoàn thành. Số từ đã ôn",
              )}{" "}
              · {count}
            </p>
          )}
          <div className="review-bar">
            <BookOpen size={30} />
            <div>
              <h2>
                {due.length} {t("due", "từ đến hạn")} · {fresh.length}{" "}
                {t("new", "từ mới")}
              </h2>
              <p>
                {t(
                  "Up to 10 terms per session. Due terms come first.",
                  "Tối đa 10 từ mỗi lượt. Ưu tiên từ đến hạn.",
                )}
              </p>
            </div>
            <button
              className="primary"
              disabled={!now}
              onClick={() =>
                start(
                  due.length + fresh.length
                    ? [...due, ...fresh].slice(0, 10)
                    : [...list]
                        .sort((a, b) => history[a[1]].due - history[b[1]].due)
                        .slice(0, 10),
                )
              }
            >
              {due.length + fresh.length
                ? t("Start practice", "Bắt đầu học")
                : t("Extra practice", "Ôn thêm")}
              <ArrowRight size={17} />
            </button>
          </div>
          <div className="word-controls">
            <label>
              <Search size={17} />
              <input
                type="search"
                placeholder={t(
                  "Search in English or Vietnamese",
                  "Tìm bằng tiếng Anh hoặc tiếng Việt",
                )}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <select
              aria-label={t("Chapter", "Chương")}
              value={chapter}
              onChange={(e) => setChapter(+e.target.value)}
            >
              <option value={0}>{t("All chapters", "Tất cả chương")}</option>
              {Array.from(new Set(terms.map(([chapter]) => chapter))).map(
                (c) => (
                  <option key={c} value={c}>
                    {t("Chapter", "Chương")} {c}
                  </option>
                ),
              )}
            </select>
          </div>
          <p className="text-xs text-[var(--text-muted)] mb-3">
            {matches.length}{" "}
            {t(
              "terms · Review schedule saved in this browser",
              "từ · Lịch ôn được lưu trên trình duyệt này",
            )}
          </p>
          {!matches.length && (
            <p>{t("No matches", "Không tìm thấy từ phù hợp")}</p>
          )}
          {matches.map((row) => {
            const [c, word, meaning] = row,
              review = history[word];
            return (
              <div key={word} className="word-row">
                <div className="flex items-center gap-2">
                  {audio(word)}
                  <button
                    aria-expanded={selected === word}
                    onClick={() => select(selected === word ? "" : word)}
                    className="term"
                  >
                    <strong>{word}</strong>
                    <span>{meaning}</span>
                    <small>
                      {"Ch."} {c}
                    </small>
                    <small>
                      {!review
                        ? t("New", "Mới")
                        : review.due <= now
                          ? t("Due", "Đến hạn")
                          : new Date(review.due).toLocaleDateString(lang)}
                    </small>
                  </button>
                </div>
                {selected === word && (
                  <div className="definition">
                    {context([word, row[3], row[4]])}
                    <button className="secondary" onClick={() => start([row])}>
                      {t("Practice term", "Luyện từ này")}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </>
      )}
    </main>
  );
}

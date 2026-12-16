"use client";

import { useState } from "react";
import type { Lesson } from "@/data/chapter1";
import type { Lang } from "@/data/i18n";

export function RequirementsLab({
  lang,
  lesson,
}: {
  lang: Lang;
  lesson?: Lesson;
}) {
  const vi = lang === "vi";
  const [misses, setMisses] = useState(8);
  const [slow, setSlow] = useState(2);
  const [rate, setRate] = useState(600);
  const [stage, setStage] = useState(1);
  const panels = [
    {
      id: "latency",
      title: vi ? "Đuôi phân bố" : "Tail latency",
      label: vi ? "Số lượt chậm trong 100 lượt" : "Slow requests out of 100",
      value: slow,
      set: setSlow,
      min: 0,
      max: 15,
      result:
        "p50 80 ms · p95 " +
        (slow > 5 ? 900 : 80) +
        " ms · p99 " +
        (slow > 1 ? 900 : 80) +
        " ms",
      note: vi
        ? "Lượt nhanh mất 80 ms, lượt chậm mất 900 ms. Quan sát p99 khi tăng từ 1 lên 2 lượt chậm."
        : "Fast requests take 80 ms and slow ones 900 ms. Watch p99 as you move from one slow request to two.",
    },
    {
      id: "reliability",
      title: vi ? "Ngân sách lỗi" : "Error budget",
      label: vi ? "Lượt lỗi trên 10.000 yêu cầu" : "Misses in 10,000 requests",
      value: misses,
      set: setMisses,
      min: 0,
      max: 20,
      result:
        (100 - misses / 100).toFixed(2) +
        "% · " +
        (misses <= 10
          ? vi
            ? "Đạt SLO"
            : "SLO met"
          : vi
            ? "Vi phạm SLO"
            : "SLO missed"),
      note: vi
        ? "Mục tiêu 99,9% cho phép 10 lượt lỗi. Thử tăng từ 10 lên 11."
        : "A 99.9% target allows 10 misses. Move from 10 to 11.",
    },
    {
      id: "scalability",
      title: vi ? "Hàng đợi sau một phút" : "Queue after one minute",
      label: vi ? "Yêu cầu đến mỗi giây" : "Arrivals per second",
      value: rate,
      set: setRate,
      min: 100,
      max: 900,
      step: 10,
      result:
        Math.max(0, rate - 500) * 60 +
        (vi ? " yêu cầu đang chờ" : " requests waiting"),
      note: vi
        ? "Hàng đợi ban đầu rỗng. Tải đều, tối đa 500 lượt xử lý mỗi giây, không bỏ yêu cầu."
        : "Start empty with steady arrivals, capacity of 500/s, and no dropped requests.",
    },
    {
      id: "maintainability",
      title: vi ? "Đổi tên cột" : "Column migration",
      label: vi ? "Giai đoạn triển khai" : "Rollout stage",
      value: stage,
      set: setStage,
      min: 1,
      max: 4,
      result: (vi
        ? [
            "Thêm cột mới",
            "Ghi cả hai và bổ sung dữ liệu",
            "Đọc cột mới, vẫn ghi cả hai",
            "Ngừng ghi và xóa cột cũ",
          ]
        : [
            "Add new column",
            "Dual write and backfill",
            "Read new, still write both",
            "Stop old writes and drop old column",
          ])[stage - 1],
      note:
        stage === 4
          ? vi
            ? "Bản cũ sẽ lỗi. Chỉ làm khi đã hết thời hạn quay lui và mọi bên đã chuyển đổi."
            : "Old binaries will fail. Only proceed after all consumers migrate and rollback expires."
          : vi
            ? "Có thể quay về luồng đọc cũ vì cột cũ vẫn được cập nhật."
            : "Old readers can still run because the old column stays current.",
    },
  ];
  return (
    <div className="grid gap-4">
      {(!lesson || lesson.id === "timeline") && <TimelineLab vi={vi} />}
      {panels
        .filter((p) => !lesson || lesson.id === p.id)
        .map((p) => (
          <section key={p.id} className="m3-card p-6 space-y-4">
            <h2 className="font-display font-bold text-lg">{p.title}</h2>
            <label className="block text-sm">
              <span className="flex justify-between gap-3">
                {p.label}
                <b>{p.value}</b>
              </span>
              <input
                type="range"
                className="w-full mt-3 accent-[var(--g-blue)]"
                min={p.min}
                max={p.max}
                step={p.step}
                value={p.value}
                onChange={(e) => p.set(e.target.valueAsNumber)}
              />
            </label>
            {p.id === "latency" && (
              <div className="grid grid-cols-20 gap-1" aria-hidden>
                {Array.from({ length: 100 }, (_, i) => (
                  <span
                    key={i}
                    className={
                      "h-2 rounded-sm " +
                      (i < 100 - slow
                        ? "bg-[var(--g-blue)]"
                        : "bg-[var(--g-red)]")
                    }
                  />
                ))}
              </div>
            )}
            <output className="block rounded-xl bg-[var(--g-blue-bg)] text-[var(--g-blue-text)] font-semibold p-4">
              {p.result}
            </output>
            <p className="text-sm text-[var(--text-secondary)]">{p.note}</p>
          </section>
        ))}
    </div>
  );
}

export function RequirementsSummary({
  lang,
  lessons,
  jump,
}: {
  lang: Lang;
  lessons: Lesson[];
  jump: (id: string) => void;
}) {
  return (
    <section className="m3-card p-6 space-y-5">
      <div className="flex justify-between gap-2">
        <h2 className="font-display font-bold text-xl">
          {lang === "vi"
            ? "Chương 2 · Yêu cầu phi chức năng"
            : "Chapter 2 · Nonfunctional requirements"}
        </h2>
        <button
          className="no-print text-[var(--g-blue-text)] cursor-pointer"
          onClick={() => window.print()}
        >
          {lang === "vi" ? "In / PDF" : "Print / PDF"}
        </button>
      </div>
      {lessons.map((l) => (
        <div key={l.id} className="space-y-1 text-sm">
          <button
            className="font-bold text-[var(--g-blue-text)] cursor-pointer hover:underline"
            onClick={() => jump(l.id)}
          >
            {l.number} · {l.shortTitle}
          </button>
          <p>{l.oneLineTakeaway}</p>
          <ul className="list-disc pl-5">
            {l.mustRemember.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

function TimelineLab({ vi }: { vi: boolean }) {
  const [followers, setFollowers] = useState(10000);
  const [active, setActive] = useState(15);
  const fmt = (n: number) => n.toLocaleString(vi ? "vi-VN" : "en-US");
  return (
    <section className="m3-card p-6 space-y-5">
      <h2 className="font-display font-bold text-lg">
        {vi
          ? "Bảng tin · Ghi trước hay ghép khi đọc?"
          : "Timeline · Push or pull?"}
      </h2>
      <p>
        {vi
          ? "Một tác giả đăng một bài. Mỗi người đọc mở bảng tin một lần. Thay đổi lượng người theo dõi và tỷ lệ đọc để so sánh."
          : "One author publishes one post. Each active reader opens the feed once. Adjust audience size and readership to compare strategies."}
      </p>
      <label className="block">
        {vi ? "Người theo dõi" : "Followers"} · {fmt(followers)}
        <input
          type="range"
          className="w-full accent-[var(--accent)]"
          min="1000"
          max="100000"
          step="1000"
          value={followers}
          onChange={(e) => setFollowers(+e.target.value)}
        />
      </label>
      <label className="block">
        {vi ? "Tỷ lệ đọc" : "Active readers"} · {active}%
        <input
          type="range"
          className="w-full accent-[var(--accent)]"
          min="0"
          max="100"
          value={active}
          onChange={(e) => setActive(+e.target.value)}
        />
      </label>
      <output className="block space-y-4">
        {[100, active].map((percent, i) => (
          <div key={i} className="text-sm">
            <strong>{i ? "Fan-out on read" : "Fan-out on write"}</strong> ·{" "}
            {fmt((followers * percent) / 100)}{" "}
            {i
              ? vi
                ? "lượt ghép"
                : "merges"
              : vi
                ? "lượt ghi bảng tin"
                : "timeline writes"}
            <div className="meter">
              <i
                style={{
                  width: percent + "%",
                  background: i ? "var(--g-green)" : "var(--accent)",
                }}
              />
            </div>
          </div>
        ))}
      </output>
      <p className="text-sm text-[var(--muted)]">
        {vi
          ? "Chỉ tính thao tác bổ sung cho bài này. Mỗi lượt ghép và lượt ghi có chi phí khác nhau. Hãy đo độ trễ thực trước khi chọn."
          : "Counts extra work for this post only. Merges and writes have different costs. Measure real latency before choosing."}
      </p>
    </section>
  );
}

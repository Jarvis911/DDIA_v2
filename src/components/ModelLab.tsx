"use client";
import { useState } from "react";
import { chapter3 } from "@/data/chapter3";
import type { Lang } from "@/data/i18n";

export function ModelLab({ lang, index }: { lang: Lang; index?: number }) {
  const t = (en: string, vi: string) => (lang === "vi" ? vi : en);
  const [selected, setSelected] = useState(0);
  const [choice, setChoice] = useState(0);
  const active = index ?? selected;
  const lessons = chapter3[lang].lessons;
  const demos: [string, string[], string, string[], string][] = [
    [
      t("Represent the same profile", "Biểu diễn cùng hồ sơ"),
      ["SQL", "JSON"],
      "Mai · Acme, Nova",
      [
        "Person(id, name)\n7 | Mai\n\nJob(person_id, employer)\n7 | Acme\n7 | Nova",
        JSON.stringify({ id: 7, name: "Mai", jobs: ["Acme", "Nova"] }, null, 2),
      ],
      t(
        "In SQL, join Job.person_id to Person.id. In JSON, read the embedded jobs array.",
        "Với SQL, nối Job.person_id với Person.id. Với JSON, đọc mảng jobs đã nhúng.",
      ),
    ],
    [
      t("Change join direction", "Đổi chiều tra cứu"),
      ["Mai → ?", "SQL → ?"],
      "Enrollment(student, course)\nMai | SQL\nMai | Python\nAn  | SQL",
      [
        "SELECT course FROM Enrollment WHERE student='Mai'\n→ SQL, Python",
        "SELECT student FROM Enrollment WHERE course='SQL'\n→ Mai, An",
      ],
      t(
        "Both directions use the same relationship rows.",
        "Hai chiều tra cứu dùng chung các dòng quan hệ.",
      ),
    ],
    [
      t("Find a product category", "Tra danh mục sản phẩm"),
      ["Star", "Snowflake"],
      "Sale(product_id=7, amount=30)",
      [
        "Product(7, 'Tea', 'Drinks')\nSale → Product → 'Drinks'",
        "Product(7, 'Tea', 4)\nCategory(4, 'Drinks')\nSale → Product → Category → 'Drinks'",
      ],
      t(
        "One extra join lets multiple products share the same category record.",
        "Thêm một phép nối giúp nhiều sản phẩm dùng chung một bản ghi danh mục.",
      ),
    ],
    [
      t("Explore the follow graph", "Duyệt đồ thị theo dõi"),
      ["1 hop", "2 hops", "3 hops"],
      "Mai → An → Bao → Linh",
      [1, 2, 3].map(
        (n) =>
          "MATCH (:Person {name:'Mai'})-[:FOLLOWS*1.." +
          n +
          "]->(b) RETURN DISTINCT b.name\n→ " +
          ["An", "Bao", "Linh"].slice(0, n).join(", "),
      ),
      t(
        "The upper bound changes which vertices are reachable.",
        "Giới hạn trên quyết định những đỉnh có thể tới.",
      ),
    ],
    [
      t("Compare reachability rules", "So sánh quy tắc truy vết"),
      ["SPARQL", "Datalog"],
      "A → B → C → D",
      [
        "SELECT ?y WHERE { :A :partOf+ ?y }\n→ B, C, D",
        "inside(X,Y) :- part(X,Y).\ninside(X,Z) :- part(X,Y), inside(Y,Z).\ninside(A,Y) → B, C, D",
      ],
      t(
        "The + operator matches one or more steps. Both examples assume the same directed facts.",
        "Toán tử + khớp một hoặc nhiều bước. Hai ví dụ dùng cùng tập dữ kiện có hướng.",
      ),
    ],
    [
      t("Choose response fields", "Chọn trường trả về"),
      ["title", "title + author"],
      "Book #7 · Ocean · Mai",
      [
        "{ book(id:7) { title } }\n→ " +
          JSON.stringify({ data: { book: { title: "Ocean" } } }),
        "{ book(id:7) { title author { name } } }\n→ " +
          JSON.stringify({
            data: { book: { title: "Ocean", author: { name: "Mai" } } },
          }),
      ],
      t(
        "Inspect the response shape. The database execution plan remains a server concern.",
        "Quan sát cấu trúc phản hồi. Máy chủ quyết định kế hoạch truy vấn dữ liệu.",
      ),
    ],
    [
      t("Replay ledger events", "Phát lại sự kiện sổ cái"),
      ["1", "2", "3"],
      "+100 → −30 → +30",
      [1, 2, 3].map(
        (n) =>
          "balance = " + [100, -30, 30].slice(0, n).reduce((a, b) => a + b, 0),
      ),
      t(
        "The third event compensates for the second without removing it.",
        "Sự kiện thứ ba bù lại sự kiện thứ hai và vẫn giữ lịch sử.",
      ),
    ],
    [
      t("Align the price vector", "Căn chỉnh vector giá"),
      ["A, B", "B, A"],
      "Q[A, B] = [2, 5]\nA = $3 · B = $8",
      ["2 × 3 + 5 × 8 = $46 ✓", "2 × 8 + 5 × 3 = $31 ✗"],
      t(
        "Both products have valid prices, but swapping their positions changes the result.",
        "Cả hai mức giá đều hợp lệ nhưng đổi thứ tự sẽ làm sai kết quả.",
      ),
    ],
  ];
  const [heading, options, input, outputs, note] = demos[active];
  return (
    <section className="m3-card p-5 space-y-4">
      {index === undefined && (
        <select
          className="secondary w-full"
          aria-label={t("Lesson", "Bài học")}
          value={active}
          onChange={(e) => {
            setSelected(+e.target.value);
            setChoice(0);
          }}
        >
          {lessons.map((l, i) => (
            <option key={l.id} value={i}>
              {l.number} · {l.shortTitle}
            </option>
          ))}
        </select>
      )}
      <h2 className="font-bold text-lg">{heading}</h2>
      <pre className="text-sm whitespace-pre-wrap break-words">{input}</pre>
      <div className="flex gap-2 flex-wrap">
        {options.map((opt, i) => (
          <button
            key={opt}
            aria-pressed={choice === i}
            className={choice === i ? "primary" : "secondary"}
            onClick={() => setChoice(i)}
          >
            {opt}
          </button>
        ))}
      </div>
      <output className="block whitespace-pre-wrap break-words rounded-lg bg-[var(--soft)] p-4 font-mono text-sm">
        {outputs[choice]}
      </output>
      <p className="text-sm text-[var(--muted)]">{note}</p>
    </section>
  );
}

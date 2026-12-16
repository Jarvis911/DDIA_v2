import { fieldNotes, type FieldNote } from "@/data/fieldNotes";

const quotes: Record<string, [string, string, string]> = {
  "4": [
    "A computer does not primarily compute in the sense of doing arithmetic.",
    "Công việc chính của máy tính không phải là tính toán theo nghĩa làm số học.",
    "Richard Feynman · Idiosyncratic Thinking, 1985",
  ],
  "1": [
    "There are no solutions; there are only trade-offs.",
    "Không có giải pháp nào trọn vẹn, chỉ có những đánh đổi.",
    "Thomas Sowell · Fred Barnes, 2005",
  ],
  "2": [
    "When was the last time a technology with a scale like that was so error-free?",
    "Lần gần nhất một công nghệ ở quy mô ấy ít gặp lỗi đến thế là khi nào?",
    "Alan Kay · Internet · Dr. Dobb’s Journal, 2012",
  ],
  "3": [
    "The limits of my language mean the limits of my world.",
    "Giới hạn ngôn ngữ của tôi là giới hạn thế giới của tôi.",
    "Ludwig Wittgenstein · Tractatus Logico-Philosophicus, 1922",
  ],
};

function Diagram({ note, vi }: { note: FieldNote; vi: boolean }) {
  const { kind, nodes } = note;
  const split = kind === "fork";
  const bars = kind === "tail" || kind === "bars";
  const matrix = kind === "matrix";
  const label =
    kind === "star"
      ? "Sale · Product, Date, Store, Customer"
      : matrix
        ? vi
          ? "Hàng là người xem, cột là phim. Dấu gạch là chưa chấm."
          : "Viewers by film. Dashes indicate missing ratings."
        : kind === "tail"
          ? vi
            ? "Minh họa độ trễ tăng ở các phân vị cao, không phải số đo của Amazon."
            : "Illustrative latency by percentile, not Amazon measurements."
          : kind === "bars"
            ? vi
              ? "Lượng việc tương đối"
              : "Relative work"
            : kind === "join"
              ? "Person ↔ Position ↔ Company"
              : split
                ? nodes[0] + " → " + nodes.slice(1).join(" + ")
                : nodes.join(" → ");
  const points = split
    ? [
        [86, 72],
        [311, 36],
        [311, 108],
      ]
    : [
        [63, 72],
        [200, 72],
        [337, 72],
      ];
  return (
    <figure className="rounded-xl bg-[#f5f4ff] px-2 py-3 text-[#352277]">
      <svg
        role="img"
        aria-label={label}
        className="mx-auto w-full max-w-lg"
        viewBox="0 0 400 144"
        textAnchor="middle"
        fontSize="15"
        fontWeight="600"
        fill="currentColor"
      >
        {kind === "star" ? (
          <>
            <path
              d="M68 27L332 117M68 117L332 27"
              stroke="#7662bf"
              strokeWidth="2"
            />
            {[...nodes, "Store", "Customer"].map((text, i) => (
              <g
                key={text}
                transform={
                  "translate(" +
                  [200, 68, 332, 68, 332][i] +
                  " " +
                  [72, 27, 27, 117, 117][i] +
                  ")"
                }
              >
                <rect
                  x="-55"
                  y="-20"
                  width="110"
                  height="40"
                  rx="8"
                  fill={i ? "white" : "#5133b5"}
                  stroke="#a899e1"
                />
                <text y="5" fill={i ? "currentColor" : "white"}>
                  {text}
                </text>
              </g>
            ))}
          </>
        ) : matrix ? (
          <>
            {nodes.map((node, i) => (
              <text key={node} x={140 + 98 * i} y="24">
                {node}
              </text>
            ))}
            {[
              [5, "—", 3],
              ["—", 4, "—"],
            ].map((row, j) => (
              <g key={j} transform={"translate(0 " + (36 + j * 51) + ")"}>
                <text x="48" y="26">
                  U{j + 1}
                </text>
                {row.map((value, i) => (
                  <g key={i}>
                    <rect
                      x={96 + i * 98}
                      width="88"
                      height="42"
                      rx="7"
                      fill={value === "—" ? "#e6e4f8" : "#5133b5"}
                    />
                    <text
                      x={140 + i * 98}
                      y="26"
                      fill={value === "—" ? "currentColor" : "white"}
                    >
                      {value}
                    </text>
                  </g>
                ))}
              </g>
            ))}
          </>
        ) : bars ? (
          nodes.map((node, i) => {
            const h = (kind === "tail" ? [16, 47, 103] : [26, 52, 104])[i];
            return (
              <g key={node}>
                <rect
                  x={37 + i * 120}
                  y={112 - h}
                  width="86"
                  height={h}
                  rx="5"
                  fill={["#a491ef", "#7358d8", "#422395"][i]}
                />
                <text x={80 + i * 120} y="135">
                  {node}
                </text>
              </g>
            );
          })
        ) : (
          <>
            <path
              d={split ? "M140 72H200V36H250M200 72V108H250" : "M115 72H285"}
              stroke="#7662bf"
              fill="none"
              strokeWidth="2"
            />
            {nodes.map((node, i) => {
              const [x, y] = points[i];
              return (
                <g key={node} transform={"translate(" + x + " " + y + ")"}>
                  <rect
                    x="-55"
                    y="-23"
                    width="110"
                    height="46"
                    rx="9"
                    fill={i === 0 ? "#5133b5" : "white"}
                    stroke="#a899e1"
                  />
                  <text y="5" fill={i === 0 ? "white" : "currentColor"}>
                    {node}
                  </text>
                  {i > 0 && <path d="M-65 -6L-56 0L-65 6Z" />}
                  {kind === "join" && i < 2 && <path d="M65 -6L56 0L65 6Z" />}
                </g>
              );
            })}
          </>
        )}
      </svg>
      {(bars || matrix) && (
        <figcaption className="text-xs text-center">{label}</figcaption>
      )}
    </figure>
  );
}
export function BookCase({
  number,
  vi,
  heading: Heading = "h2",
}: {
  number: string;
  vi: boolean;
  heading?: "h2" | "h4";
}) {
  const note = fieldNotes[number];
  if (!note) return null;
  const [chapter, part] = number.split(".");
  const [quote, translation, source] = quotes[chapter];
  const k = vi ? 1 : 0;
  return (
    <section className="m3-card p-5 sm:p-6 space-y-4" key={number}>
      <div className="flex flex-wrap justify-between gap-2 text-xs font-semibold text-[var(--g-blue-text)]">
        <span>
          {vi ? "TÌNH HUỐNG VẬN DỤNG" : "APPLIED CASE"} · {number}
        </span>
        <span>
          Chapter_{chapter}.pdf · {vi ? "tr." : "p."} {note.page}
        </span>
      </div>
      <Heading className="text-xl font-semibold">{note.title[k]}</Heading>
      <Diagram note={note} vi={vi} />
      <p>{note.prompt[k]}</p>
      <details className="rounded-lg bg-[var(--surface-subtle)] p-4">
        <summary className="cursor-pointer font-semibold text-[var(--g-blue-text)]">
          {vi ? "Xem phân tích và bài học" : "Reveal the reasoning and lesson"}
        </summary>
        <p className="mt-3">{note.answer[k]}</p>
      </details>
      {part === "1" && (
        <blockquote className="border-l-2 border-[var(--g-blue)] pl-4 space-y-2">
          <p className="italic" lang="en">
            “{quote}”
          </p>
          {vi && <p className="text-sm">{translation}</p>}
          <footer className="text-xs text-[var(--text-secondary)]">
            {source} · {vi ? "Mở đầu chương, tr. 1" : "Chapter opening, p. 1"}
          </footer>
        </blockquote>
      )}
    </section>
  );
}

"use client";
import { useState } from "react";
export function PracticeLab({ chapter, vi }: { chapter: number; vi: boolean }) {
  const [x, change] = useState([0, 6, 20, 3, 12][chapter]);
  const [input, setInput] = useState("");
  const [checked, setChecked] = useState(false);
  const t = (en: string, vn: string) => (vi ? vn : en);
  const [title, quantity, prompt, answer, why] =
    chapter === 4
      ? [
          t("LSM write amplification", "Khuếch đại ghi trong LSM"),
          t("GB rewritten by compaction", "Số GB ghi lại khi gộp tệp"),
          t(
            "The application writes 4 GB. The recovery log and the flush each write 4 GB. Include compaction below. What is the ratio of physical to logical bytes?",
            "Ứng dụng ghi 4 GB. Nhật ký phục hồi và lần ghi từ bộ nhớ ra tệp mỗi bên ghi 4 GB. Tính cả phần gộp tệp bên dưới, số byte thực ghi gấp mấy lần số byte logic?",
          ),
          (8 + x) / 4,
          t(
            "Count all three writes before dividing by the application input.",
            "Cộng đủ ba nguồn ghi rồi chia cho dữ liệu đầu vào.",
          ) +
            " (4 + 4 + " +
            x +
            ") / 4",
        ]
      : chapter === 1
        ? [
            t("Cost of elastic compute", "Chi phí co giãn tài nguyên"),
            t("Compute hours per day", "Số giờ chạy máy mỗi ngày"),
            t(
              "A warehouse runs for 30 days at $4 per active hour plus $120 fixed storage per month. What is the monthly bill in USD, ignoring other charges?",
              "Kho dữ liệu chạy trong 30 ngày, giá 4 USD mỗi giờ hoạt động, cộng 120 USD lưu trữ cố định mỗi tháng. Bỏ qua chi phí khác, hóa đơn tháng là bao nhiêu USD?",
            ),
            x * 120 + 120,
            t(
              "30 days × hours × 4 + 120. Even at zero compute hours the storage charge remains.",
              "30 ngày × số giờ × 4 + 120. Khi tắt hết máy tính vẫn còn chi phí lưu trữ.",
            ),
          ]
        : chapter === 2
          ? [
              t("Tail latency", "Độ trễ ở đuôi phân bố"),
              t("Independent calls per page", "Số lời gọi độc lập mỗi trang"),
              t(
                "Each call has a 1% chance of being slow. The page waits for every call. What percentage of pages encounter at least one slow call? Round to one decimal place.",
                "Mỗi lời gọi có 1% khả năng chậm. Trang phải đợi mọi lời gọi. Bao nhiêu phần trăm lượt mở trang gặp ít nhất một lời gọi chậm? Làm tròn đến một chữ số thập phân.",
              ),
              Math.round((1 - 0.99 ** x) * 1000) / 10,
              t(
                "Compute the probability all calls are fast, then take its complement. Shared dependencies can invalidate independence.",
                "Tính xác suất tất cả cùng nhanh rồi lấy phần bù. Phụ thuộc chung có thể làm mất tính độc lập.",
              ) +
                " (1 − 0.99^" +
                x +
                ") × 100",
            ]
          : [
              t("Counting rows after joins", "Đếm dòng sau phép nối"),
              t("Jobs per profile", "Số công việc mỗi hồ sơ"),
              t(
                "A profile has two degrees. Each job and degree is a separate row. Join jobs and degrees independently to the same profile by ID. How many rows result before aggregation?",
                "Một hồ sơ có hai bằng cấp. Mỗi việc và mỗi bằng là một dòng riêng. Nối hai bảng độc lập vào hồ sơ theo ID. Có bao nhiêu dòng trước khi tổng hợp?",
              ),
              x * 2,
              t(
                "Every job pairs with both degrees. Group each child table before joining to avoid counting jobs twice.",
                "Mỗi việc ghép với cả hai bằng. Nhóm riêng từng bảng con trước khi nối để tránh đếm việc hai lần.",
              ),
            ];
  const correct = Number(input.replace(",", ".")) === answer;
  return (
    <section className="m3-card p-5 mb-6 space-y-4">
      <h2 className="text-xl font-bold">{title}</h2>
      <p>{prompt}</p>
      <label className="block">
        {quantity} · <b>{x}</b>
        <input
          className="block w-full my-3"
          type="range"
          min={chapter === 1 ? 0 : 1}
          max={[0, 24, 100, 12, 40][chapter]}
          value={x}
          onChange={(e) => {
            change(e.target.valueAsNumber);
            setChecked(false);
            setInput("");
          }}
        />
      </label>
      <form
        className="flex gap-3 flex-wrap"
        onSubmit={(e) => {
          e.preventDefault();
          setChecked(true);
        }}
      >
        <input
          inputMode="decimal"
          required
          pattern="[0-9]+([.,][0-9]+)?"
          className="border rounded p-2 min-w-0 max-w-full"
          placeholder={t("Your estimate", "Kết quả dự đoán")}
          aria-label={t("Your estimate", "Kết quả dự đoán")}
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setChecked(false);
          }}
        />
        <button className="primary">
          {t("Check calculation", "Kiểm tra phép tính")}
        </button>
      </form>
      {checked && (
        <p role="status">
          <strong>
            {correct
              ? t("Correct", "Đúng")
              : t("Review the calculation", "Xem lại phép tính")}{" "}
            · {answer.toLocaleString(vi ? "vi-VN" : "en-US")}
            {chapter === 2 ? "%" : chapter === 1 ? " USD" : ""}
          </strong>{" "}
          {why}
        </p>
      )}
    </section>
  );
}

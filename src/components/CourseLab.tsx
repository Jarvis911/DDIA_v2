"use client";
import { useState } from "react";

export function CourseLab({ chapter, vi }: { chapter: number; vi: boolean }) {
  const [x, setX] = useState(3);
  const t = (en: string, vn: string) => (vi ? vn : en);
  const labs: Record<number, [string, string, number, string]> = {
    4: [
      t("Column scan", "Đọc theo cột"),
      t(
        "Columns selected from 100 equal-size columns, 2 GB each. Ignore metadata and compression.",
        "Số cột chọn trong 100 cột, mỗi cột 2 GB. Bỏ qua siêu dữ liệu và nén.",
      ),
      100,
      t(
        "GB read instead of 200 GB for a full scan",
        "GB cần đọc so với 200 GB khi quét toàn bảng",
      ),
    ],
    5: [
      t("Rolling upgrade", "Nâng cấp cuốn chiếu"),
      t(
        "Upgraded readers out of 10. Only new readers understand the new format. How many still need the old format?",
        "Số bên đọc đã nâng cấp trong 10 bên. Chỉ phiên bản mới hiểu định dạng mới. Còn bao nhiêu bên cần định dạng cũ?",
      ),
      10,
      t("legacy readers", "bên đọc cũ"),
    ],
    6: [
      t("Quorum overlap", "Giao giữa các quorum"),
      t(
        "Write acknowledgments W out of 5 fixed replicas. Read from 3. Minimum overlap is max(0, W + 3 − 5). Overlap alone cannot resolve concurrent writes.",
        "Số xác nhận ghi W trong 5 bản sao cố định. Đọc từ 3 bản. Số bản giao nhau tối thiểu là max(0, W + 3 − 5). Có giao nhau vẫn chưa giải quyết được ghi đồng thời.",
      ),
      5,
      t(
        "replicas guaranteed in both sets",
        "bản sao chắc chắn thuộc cả hai tập",
      ),
    ],
    7: [
      t("Hot shard", "Phân mảnh quá tải"),
      t(
        "Shards sharing 900 requests/s evenly. Another 600 requests/s target a single key. Estimate load on its shard.",
        "Số mảnh chia đều 900 yêu cầu/giây. Thêm 600 yêu cầu/giây cho cùng một khóa. Tính tải trên mảnh chứa khóa đó.",
      ),
      30,
      t("requests/s on the busiest shard", "yêu cầu/giây trên mảnh bận nhất"),
    ],
    8: [
      t("Lost updates", "Mất cập nhật"),
      t(
        "Workers all read 10 before any writes, then each stores 11. How many increments are lost compared with atomic increments?",
        "Các tiến trình cùng đọc 10 trước khi ghi, rồi mỗi tiến trình ghi 11. Mất bao nhiêu lần tăng so với tăng nguyên tử?",
      ),
      20,
      t("lost increments", "lần tăng bị mất"),
    ],
    9: [
      t("Timeout", "Hết thời gian chờ"),
      t(
        "Queue delay in ms. Processing and transport add 50 ms. The client gives up after 200 ms, but the operation may still commit.",
        "Thời gian đợi trong hàng (ms). Xử lý và truyền thêm 50 ms. Máy khách chờ tối đa 200 ms, thao tác vẫn có thể hoàn tất sau đó.",
      ),
      300,
      "ms · " +
        (x + 50 > 200
          ? t("timeout", "quá hạn")
          : t("within budget", "trong hạn")),
    ],
    10: [
      t("Majority", "Đa số"),
      t(
        "Voting members. How many may be down while the rest can still form a strict majority?",
        "Số thành viên biểu quyết. Có thể mất bao nhiêu thành viên mà phần còn lại vẫn chiếm quá nửa?",
      ),
      15,
      t(
        "failures tolerated for quorum",
        "thành viên có thể mất mà vẫn đủ quorum",
      ),
    ],
    11: [
      t("Broadcast join", "Phép nối broadcast"),
      t(
        "Workers receiving a 5 MB table once each. Ignore network overhead.",
        "Số máy nhận bảng 5 MB, mỗi máy nhận một lần. Bỏ qua chi phí giao thức.",
      ),
      100,
      t("MB delivered", "MB đã truyền"),
    ],
    12: [
      t("Event time", "Thời gian sự kiện"),
      t(
        "Minutes after 10:00 when a 09:59 event arrives. Use a processing-time cutoff. Arrivals at or after 10:05 are diverted.",
        "Số phút sau 10:00 khi nhận sự kiện lúc 09:59. Dùng giờ xử lý làm hạn chốt. Sự kiện đến từ 10:05 trở đi được chuyển riêng.",
      ),
      15,
      t("minutes in transit", "phút trên đường truyền") +
        " · " +
        (x >= 5
          ? t("late stream", "luồng đến trễ")
          : t("included", "được tính")),
    ],
    13: [
      t("Rebuild backlog", "Dữ liệu tồn khi dựng lại"),
      t(
        "Minutes spent replaying at 150 events/s while 100 new events/s arrive. Start with 30,000 pending events.",
        "Số phút phát lại với tốc độ 150 sự kiện/giây trong khi nhận thêm 100 sự kiện/giây. Ban đầu tồn 30.000 sự kiện.",
      ),
      10,
      t("pending events", "sự kiện còn tồn"),
    ],
    14: [
      t("False positives", "Dương tính giả"),
      t(
        "False positive rate (%) among 1,000 legitimate applications. Estimate the number of applicants who may need to appeal.",
        "Tỷ lệ dương tính giả (%) trong 1.000 hồ sơ hợp lệ. Ước tính số người có thể phải khiếu nại.",
      ),
      100,
      t("legitimate applications flagged", "hồ sơ hợp lệ bị gắn cờ"),
    ],
  };
  const results: Record<number, number> = {
    4: 2 * x,
    5: 10 - x,
    6: Math.max(0, x - 2),
    7: 600 + 900 / x,
    8: x - 1,
    9: x + 50,
    10: Math.floor((x - 1) / 2),
    11: x * 5,
    12: x + 1,
    13: 30000 - 3000 * x,
    14: 10 * x,
  };
  const [title, label, max, unit] = labs[chapter];
  return (
    <section className="m3-card p-6 space-y-6">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <label className="block space-y-4">
        <span>{label}</span>
        <strong className="block text-2xl">{x}</strong>
        <input
          type="range"
          className="w-full accent-[var(--g-blue)]"
          min={1}
          max={max}
          value={x}
          onChange={(e) => setX(e.target.valueAsNumber)}
        />
      </label>
      <output className="block rounded-lg bg-[var(--surface-subtle)] p-5">
        <b className="text-xl">
          {results[chapter].toLocaleString(vi ? "vi-VN" : "en-US", {
            maximumFractionDigits: 1,
          })}
        </b>{" "}
        {unit}
      </output>
    </section>
  );
}

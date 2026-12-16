import { foundations } from "@/data/foundations";
import { BookCase } from "@/components/BookCase";
const headings = [
  "Đánh đổi trong kiến trúc hệ thống dữ liệu",
  "Xác định yêu cầu phi chức năng",
  "Mô hình dữ liệu và ngôn ngữ truy vấn",
  "Lưu trữ và truy xuất",
];
export default function Foundations() {
  return (
    <main lang="vi" className="mx-auto max-w-3xl px-5 py-10 space-y-8">
      <a href="/" className="text-[var(--g-blue-text)] underline">
        ← Quay lại bài học
      </a>
      <h1 className="text-3xl font-bold">DDIA 2e · Bốn chương nền tảng</h1>
      <p className="leading-relaxed">
        Khi xây bảng tin, bạn sẽ lưu dữ liệu ở đâu, làm sao biết bảng tin đủ
        nhanh và biểu diễn quan hệ theo dõi như thế nào? Ba chương đầu lần lượt
        cho ta cách chọn kiến trúc, đo kết quả và mô hình hóa dữ liệu. Chương 4
        đi tiếp xuống các trang và tệp mà cơ sở dữ liệu phải đọc, ghi để phục vụ
        truy vấn. Số trang bên dưới tính theo từng tệp PDF của chương. Các tình
        huống và hình minh họa được biên soạn để thực hành.
      </p>
      <nav className="grid gap-2">
        {headings.map((h, i) => (
          <a
            key={h}
            href={"#c" + (i + 1)}
            className="underline text-[var(--g-blue-text)]"
          >
            {i + 1}. {h}
          </a>
        ))}
      </nav>
      {headings.map((h, i) => (
        <section className="space-y-7" key={h} id={"c" + (i + 1)}>
          <h2 className="text-2xl font-bold">
            {i + 1}. {h}
          </h2>
          {Object.entries(foundations)
            .filter(([n]) => n.startsWith(i + 1 + "."))
            .map(([n, { pages, vi }]) => (
              <article key={n} className="space-y-4">
                <h3 className="text-xl font-semibold">
                  {n} · {vi[0]}
                </h3>
                <small>
                  Chapter_{i + 1}.pdf · tr. {pages}
                </small>
                {vi.slice(1).map((p) => (
                  <p className="leading-relaxed" key={p}>
                    {p}
                  </p>
                ))}
                <BookCase number={n} vi heading="h4" />
              </article>
            ))}
        </section>
      ))}
      <section className="space-y-4 border-t pt-6">
        <h2 className="text-2xl font-bold">
          Ghép bốn chương vào một quyết định
        </h2>
        <p className="leading-relaxed">
          Một người sửa bài đăng. Tại sao bảng tin của bạn bè vẫn hiện câu cũ?
          Hãy bắt đầu từ chương 1. Bản gốc đã đổi, nhưng bảng tin là dữ liệu dẫn
          xuất. Chương 2 buộc ta hỏi thêm việc cập nhật chậm bao lâu thì bị xem
          là lỗi. Đo tốc độ mở bảng tin sẽ bỏ sót vấn đề này.
        </p>
        <p className="leading-relaxed">
          Chương 3 gợi ý xem lại thứ được sao chép. Nếu mỗi bảng tin chứa cả nội
          dung, sửa một bài có thể kéo theo hàng triệu lần cập nhật. Nếu chỉ
          chứa mã bài, khi đọc ta cần lấy nội dung theo mã. Đổi lại, ta có thể
          gom nhiều mã để đọc cùng lúc và giảm số nơi cần sửa. Vẫn phải kiểm tra
          độ mới của cache nội dung. Quyết định cuối cùng phụ thuộc vào tần suất
          đọc, sửa và giới hạn trễ đã hứa với người dùng.
        </p>
        <p className="leading-relaxed">
          Đến chương 4, hãy xét thứ tự khóa. Chỉ mục theo (người nhận, thời
          điểm) giúp đọc các bài gần nhất của một người trong một khoảng khóa.
          Nhưng nếu đã chèn mã bài vào hàng triệu bảng tin, từng mục chỉ mục vẫn
          phải được ghi và có thể được ghi lại khi gộp tệp. Hãy đo cả thời gian
          mở bảng tin và lượng ghi vật lý khi một tác giả nổi tiếng đăng bài.
        </p>
      </section>
    </main>
  );
}

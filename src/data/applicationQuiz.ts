import type { Lesson, QuizQuestion, Flashcard } from "./chapter1";
import { foundationWords } from "./foundationWords.ts";
type Pair = [string, string];
interface Exercise {
  number: string;
  scenario: Pair;
  question: Pair;
  options: [Pair, Pair, Pair];
  correctIndex: 0 | 1 | 2;
  explanation: Pair;
}
const exercises: Exercise[] = [
  {
    number: "1.1",
    scenario: [
      "A shop writes an order and then publishes a message. It crashes between steps.",
      "Đơn đã lưu nhưng máy chủ sập trước lúc phát thông điệp.",
    ],
    question: [
      "What preserves the intent to notify?",
      "Làm sao giữ được ý định gửi thông báo?",
    ],
    options: [
      ["Increase the broker capacity", "Tăng công suất broker"],
      [
        "Save a pending notification with the order",
        "Lưu việc cần gửi trong cùng giao dịch với đơn",
      ],
      ["Cache the order longer", "Giữ đơn lâu hơn trong cache"],
    ],
    correctIndex: 1,
    explanation: [
      "A shared commit leaves a durable task to retry. Consumers still need to tolerate duplicates.",
      "Cùng cam kết giúp còn việc để gửi lại. Bên nhận vẫn cần xử lý trùng.",
    ],
  },
  {
    number: "1.2",
    scenario: [
      "A daily report scans every sale while checkout writes one basket.",
      "Báo cáo ngày quét mọi giao dịch trong khi thanh toán ghi từng giỏ.",
    ],
    question: [
      "The report may lag an hour. What isolates the workloads?",
      "Báo cáo có thể trễ một giờ. Cách nào tách tải?",
    ],
    options: [
      [
        "Refresh a separate analytical copy every 30 minutes",
        "Làm mới kho phân tích riêng mỗi 30 phút",
      ],
      [
        "Run the full scan at every checkout",
        "Quét toàn bảng mỗi lần thanh toán",
      ],
      ["Add an index only on receipt ID", "Chỉ thêm chỉ mục mã hóa đơn"],
    ],
    correctIndex: 0,
    explanation: [
      "A separate store isolates scans. Monitor refresh completion because scheduling alone cannot guarantee freshness.",
      "Kho riêng tách tải quét. Cần theo dõi lúc hoàn tất vì chỉ đặt lịch chưa bảo đảm độ mới.",
    ],
  },
  {
    number: "1.2",
    scenario: [
      "A lake contains raw files from two currencies.",
      "Hồ dữ liệu có hai tệp doanh số dùng hai loại tiền.",
    ],
    question: [
      "Which step makes a combined revenue metric meaningful?",
      "Điều gì giúp tổng doanh thu có ý nghĩa?",
    ],
    options: [
      ["Compress both files", "Nén cả hai tệp"],
      ["Move both files into one folder", "Chuyển chúng vào cùng thư mục"],
      [
        "Agree on exchange rates and conversion dates",
        "Thống nhất tỷ giá và ngày quy đổi",
      ],
    ],
    correctIndex: 2,
    explanation: [
      "Combining storage does not align business semantics. Document units and conversion rules before summing.",
      "Lưu chung chưa thống nhất ý nghĩa. Cần quy tắc về đơn vị và quy đổi trước khi cộng.",
    ],
  },
  {
    number: "1.3",
    scenario: [
      "Only daily totals survive. Individual purchase records were deleted.",
      "Chỉ còn tổng tiền từng ngày. Chi tiết mua hàng đã bị xóa.",
    ],
    question: [
      "Can the original baskets be reconstructed exactly?",
      "Có dựng lại chính xác từng giỏ hàng không?",
    ],
    options: [
      ["Yes, by sorting totals", "Có, bằng cách sắp tổng tiền"],
      ["Yes, by replicating totals", "Có, bằng cách nhân bản tổng"],
      [
        "No, many baskets yield the same total",
        "Không, nhiều giỏ cho cùng tổng",
      ],
    ],
    correctIndex: 2,
    explanation: [
      "Aggregation discards detail. A derived view cannot restore facts it never retained.",
      "Tổng hợp đã bỏ chi tiết. Khung nhìn không thể khôi phục những dữ kiện chưa giữ lại.",
    ],
  },
  {
    number: "1.4",
    scenario: [
      "Compute costs 3 dollars/hour for 20 hours. Storage costs 25 dollars monthly and transfers cost 15 dollars.",
      "Máy tính giá 3 USD/giờ chạy 20 giờ. Lưu trữ 25 USD/tháng và truyền dữ liệu 15 USD.",
    ],
    question: [
      "Monthly cost with no other charges?",
      "Tổng tháng nếu không có phí khác?",
    ],
    options: [
      ["60 dollars", "60 USD"],
      ["100 dollars", "100 USD"],
      ["85 dollars", "85 USD"],
    ],
    correctIndex: 1,
    explanation: [
      "Compute contributes 60. Storage and transfer add another 40 even if workers stop.",
      "Tính toán tốn 60. Lưu trữ và truyền dữ liệu thêm 40 dù đã tắt máy.",
    ],
  },
  {
    number: "1.4",
    scenario: [
      "A managed service reports successful backups every night.",
      "Dịch vụ báo sao lưu thành công mỗi đêm.",
    ],
    question: [
      "What best tests a two-hour recovery promise?",
      "Kiểm tra cam kết phục hồi hai giờ thế nào?",
    ],
    options: [
      [
        "Restore a recent backup and verify data under a timer",
        "Bấm giờ khôi phục và kiểm tra dữ liệu từ bản gần đây",
      ],
      ["Count backup files", "Đếm tệp sao lưu"],
      ["Check disk size alone", "Chỉ xem dung lượng đĩa"],
    ],
    correctIndex: 0,
    explanation: [
      "Recovery includes obtaining, restoring and validating usable data. Backup success measures only the first part of the process.",
      "Phục hồi gồm lấy bản sao, khôi phục và kiểm tra dữ liệu dùng được. Sao lưu thành công chưa kiểm tra các bước sau.",
    ],
  },
  {
    number: "1.5",
    scenario: [
      "Server work takes 4 ms. The network round trip takes 160 ms.",
      "Xử lý mất 4 ms. Một lượt mạng khứ hồi mất 160 ms.",
    ],
    question: [
      "What improvement can halving server work alone deliver?",
      "Chỉ giảm nửa thời gian xử lý thì tiết kiệm bao nhiêu?",
    ],
    options: [
      ["80 ms", "80 ms"],
      ["2 ms", "2 ms"],
      ["82 ms", "82 ms"],
    ],
    correctIndex: 1,
    explanation: [
      "Total time falls from 164 to 162 ms. The network component stays fixed.",
      "Tổng giảm từ 164 xuống 162 ms. Phần mạng giữ nguyên.",
    ],
  },
  {
    number: "1.6",
    scenario: [
      "A map needs monthly visitor counts by province.",
      "Bản đồ cần số lượt khách mỗi tỉnh theo tháng.",
    ],
    question: [
      "Which design most directly reduces exposure after counting?",
      "Sau khi đếm, cách nào giảm rủi ro lộ hành trình trực tiếp nhất?",
    ],
    options: [
      [
        "Keep exact coordinates under stable aliases",
        "Giữ tọa độ chính xác theo bí danh cố định",
      ],
      [
        "Copy location history into a second region",
        "Sao chép hành trình sang vùng khác",
      ],
      [
        "Keep sufficient aggregates and discard unnecessary precise traces",
        "Giữ số liệu tổng hợp cần thiết và bỏ tọa độ chi tiết không cần dùng",
      ],
    ],
    correctIndex: 2,
    explanation: [
      "Aliases can still link repeated visits. Limit precision and retention and consider small groups that remain identifiable.",
      "Bí danh vẫn nối được nhiều lần ghé. Giảm độ chi tiết và thời gian lưu, đồng thời xét khả năng nhận diện nhóm nhỏ.",
    ],
  },
  {
    number: "2.1",
    scenario: [
      "100 authors each post once. 99 have 10 followers and one has 10,000.",
      "100 tác giả mỗi người đăng một bài. 99 người có 10 người theo dõi, một người có 10.000.",
    ],
    question: [
      "How many feed inserts does eager fan-out require?",
      "Nếu chèn ngay vào mọi bảng tin, cần bao nhiêu lượt?",
    ],
    options: [
      ["1,000", "1.000"],
      ["10,099", "10.099"],
      ["10,990", "10.990"],
    ],
    correctIndex: 2,
    explanation: [
      "99 × 10 + 10,000 = 10,990. The median follower count hides the expensive outlier.",
      "99 × 10 + 10.000 = 10.990. Trung vị người theo dõi che mất trường hợp cực lớn.",
    ],
  },
  {
    number: "2.1",
    scenario: [
      "A cache returns in 15 ms, but new posts appear after 45 seconds.",
      "Cache trả lời sau 15 ms nhưng bài mới mất 45 giây mới hiện.",
    ],
    question: [
      "What measures the missed five-second freshness goal?",
      "Đo gì để thấy vi phạm mục tiêu cập nhật trong 5 giây?",
    ],
    options: [
      ["Cache response time", "Thời gian cache phản hồi"],
      ["Publication-to-visibility delay", "Độ trễ từ đăng tới hiển thị"],
      ["Number of cache hits", "Số lần đọc trúng cache"],
    ],
    correctIndex: 1,
    explanation: [
      "A fast response may contain old results. Time the post until a follower can see it.",
      "Phản hồi nhanh vẫn có thể chứa bài cũ. Đo từ lúc đăng đến khi người theo dõi thấy bài.",
    ],
  },
  {
    number: "2.2",
    scenario: [
      "A page waits for two independent calls. Each has a 10% chance of being slow.",
      "Trang đợi hai lời gọi độc lập. Mỗi lời gọi có 10% khả năng chậm.",
    ],
    question: [
      "Probability that at least one is slow?",
      "Xác suất ít nhất một lần chậm?",
    ],
    options: [
      ["20%", "20%"],
      ["1%", "1%"],
      ["19%", "19%"],
    ],
    correctIndex: 2,
    explanation: [
      "Both are fast with probability 0.9 × 0.9. Subtract 81% from 100%. Correlated calls need a different model.",
      "Cả hai nhanh với xác suất 0,9 × 0,9. Lấy 100% trừ 81%. Nếu hai lần phụ thuộc nhau phải đổi mô hình.",
    ],
  },
  {
    number: "2.2",
    scenario: [
      "A request waits 90 ms, runs for 15 ms and spends 25 ms in transit. The stages do not overlap.",
      "Yêu cầu chờ 90 ms, xử lý 15 ms và truyền 25 ms. Các bước không chồng lấn.",
    ],
    question: [
      "Which pair gives service time then response time?",
      "Thời gian xử lý rồi thời gian phản hồi lần lượt là bao nhiêu?",
    ],
    options: [
      ["15 ms and 130 ms", "15 ms và 130 ms"],
      ["105 ms and 130 ms", "105 ms và 130 ms"],
      ["15 ms and 40 ms", "15 ms và 40 ms"],
    ],
    correctIndex: 0,
    explanation: [
      "Service is the active 15 ms. The user experiences all three intervals.",
      "Xử lý thực sự mất 15 ms. Người dùng chờ cả ba khoảng cộng lại.",
    ],
  },
  {
    number: "2.3",
    scenario: [
      "Two replicas share one power supply.",
      "Hai bản sao dùng chung một nguồn điện.",
    ],
    question: [
      "Which test reveals the shared failure mode?",
      "Phép thử nào bộc lộ rủi ro chung?",
    ],
    options: [
      ["Restart one process", "Khởi động lại một tiến trình"],
      [
        "Simulate power loss to that supply in an isolated test",
        "Mô phỏng mất nguồn đó trong môi trường thử riêng",
      ],
      ["Measure steady-state throughput", "Đo thông lượng ổn định"],
    ],
    correctIndex: 1,
    explanation: [
      "Stopping a process leaves power available to both. A common dependency must be tested directly in a controlled setting.",
      "Dừng tiến trình vẫn để nguồn điện hoạt động. Cần mô phỏng mất chính thành phần dùng chung trong điều kiện kiểm soát.",
    ],
  },
  {
    number: "2.4",
    scenario: [
      "Arrivals are fixed at 900 tasks/s and capacity is 750 tasks/s. The queue starts empty with no drops.",
      "Mỗi giây đến 900 việc, xử lý được 750. Hàng đợi ban đầu trống và không bỏ việc.",
    ],
    question: [
      "How many tasks wait after 20 seconds?",
      "Sau 20 giây còn bao nhiêu việc chờ?",
    ],
    options: [
      ["3,000", "3.000"],
      ["15,000", "15.000"],
      ["18,000", "18.000"],
    ],
    correctIndex: 0,
    explanation: [
      "The backlog grows by 150 tasks each second. Total arrivals and completions are different measures.",
      "Mỗi giây tồn thêm 150 việc. Tổng việc đến và tổng việc đã xử lý là hai đại lượng khác.",
    ],
  },
  {
    number: "2.4",
    scenario: [
      "You need to measure the cost of supporting twice as many readers at the same p99.",
      "Cần đo chi phí phục vụ gấp đôi người đọc với cùng p99.",
    ],
    question: ["What should stay fixed?", "Giữ cố định gì?"],
    options: [
      ["The number of servers regardless of delay", "Số máy bất kể độ trễ"],
      ["The total number of requests per second", "Tổng lượt yêu cầu mỗi giây"],
      [
        "The latency objective and workload mix",
        "Mục tiêu độ trễ và cơ cấu yêu cầu",
      ],
    ],
    correctIndex: 2,
    explanation: [
      "Vary demand and resources while holding the service target and request mix constant. Measure the resources needed to meet it.",
      "Thay đổi tải và tài nguyên trong khi giữ mục tiêu dịch vụ và tỷ lệ các loại yêu cầu. Đo tài nguyên cần để đạt mục tiêu.",
    ],
  },
  {
    number: "2.5",
    scenario: [
      "After a migration all new orders exist only in the new store.",
      "Sau chuyển đổi, đơn mới chỉ nằm ở kho mới.",
    ],
    question: [
      "What makes switching reads back unsafe?",
      "Vì sao đọc lại từ kho cũ không an toàn?",
    ],
    options: [
      ["The old store lacks recent writes", "Kho cũ thiếu lần ghi mới"],
      ["The old store has fewer indexes", "Kho cũ ít chỉ mục hơn"],
      ["The new store has more memory", "Kho mới có nhiều RAM hơn"],
    ],
    correctIndex: 0,
    explanation: [
      "Catch up and validate the old copy before routing back. Redirecting traffic alone cannot restore missing records.",
      "Đồng bộ bù và xác minh kho cũ trước khi chuyển lại. Đổi hướng truy cập không tự bổ sung dữ liệu.",
    ],
  },
  {
    number: "3.1",
    scenario: [
      "Older profiles lack the field languages.",
      "Hồ sơ cũ thiếu trường languages.",
    ],
    question: [
      "What reader behavior preserves the difference between unknown and explicitly empty?",
      "Đọc thế nào để phân biệt chưa biết và đã khai không có?",
    ],
    options: [
      ["Convert both to an empty list", "Đổi cả hai thành danh sách rỗng"],
      [
        "Treat missing as unknown and an empty list as known empty",
        "Thiếu là chưa biết, danh sách rỗng là đã khai trống",
      ],
      ["Reject every old profile", "Từ chối mọi hồ sơ cũ"],
    ],
    correctIndex: 1,
    explanation: [
      "Schema-on-read requires an explicit missing-value rule. Absence and a recorded empty list may have different meanings.",
      "Lược đồ khi đọc cần quy tắc xử lý giá trị thiếu. Không có trường và khai danh sách rỗng có thể khác nghĩa.",
    ],
  },
  {
    number: "3.2",
    scenario: [
      "One person has three jobs and two qualifications. Join both child tables to that person independently.",
      "Một người có ba công việc và hai bằng cấp. Nối độc lập cả hai bảng con vào người đó.",
    ],
    question: [
      "How many rows appear before grouping?",
      "Trước khi nhóm có mấy dòng?",
    ],
    options: [
      ["5", "5"],
      ["3", "3"],
      ["6", "6"],
    ],
    correctIndex: 2,
    explanation: [
      "Each job pairs with both qualifications. Aggregate each child set separately to avoid multiplying rows.",
      "Mỗi việc ghép với hai bằng. Tổng hợp riêng từng bảng con trước khi nối để tránh nhân dòng.",
    ],
  },
  {
    number: "3.3",
    scenario: [
      "A 60-dollar sale belongs to a product with three tags. Joining tags produces three copies.",
      "Một dòng bán 60 USD có sản phẩm mang ba nhãn. Nối bảng nhãn tạo ba bản.",
    ],
    question: [
      "How much does a naive sum overstate revenue by?",
      "Phép cộng thông thường làm doanh thu tăng sai bao nhiêu?",
    ],
    options: [
      ["120 dollars", "120 USD"],
      ["180 dollars", "180 USD"],
      ["60 dollars", "60 USD"],
    ],
    correctIndex: 0,
    explanation: [
      "The sum is 180 instead of 60. The excess is 120. Define the allocation rule before grouping by tag.",
      "Tổng là 180 thay vì 60. Phần thừa là 120. Cần quy tắc phân bổ trước khi nhóm theo nhãn.",
    ],
  },
  {
    number: "3.4",
    scenario: [
      "A person’s birthplace points directly to the target country. Other people point to cities within it.",
      "Nơi sinh của một người trỏ thẳng vào quốc gia đích. Người khác trỏ tới thành phố thuộc quốc gia đó.",
    ],
    question: [
      "Which containment traversal includes both?",
      "Duyệt quan hệ bao chứa thế nào để lấy cả hai?",
    ],
    options: [
      ["Exactly one hop", "Đúng một bước"],
      ["Zero or more hops", "Từ không bước trở lên"],
      ["At least two hops", "Ít nhất hai bước"],
    ],
    correctIndex: 1,
    explanation: [
      "A country already equal to the target needs zero containment edges. Cities may need multiple edges.",
      "Quốc gia đã là đích nên cần không bước bao chứa. Thành phố có thể cần nhiều bước.",
    ],
  },
  {
    number: "3.5",
    scenario: [
      "The only facts are A within B and B within C. The rules copy direct pairs and extend paths transitively.",
      "Chỉ biết A thuộc B và B thuộc C. Quy tắc giữ cặp trực tiếp và nối đường theo tính bắc cầu.",
    ],
    question: [
      "How many distinct ordered pairs result?",
      "Có bao nhiêu cặp có thứ tự khác nhau?",
    ],
    options: [
      ["3", "3"],
      ["2", "2"],
      ["4", "4"],
    ],
    correctIndex: 0,
    explanation: [
      "The two direct pairs imply A within C. Neither reversal nor self-membership is a rule here.",
      "Hai cặp trực tiếp suy ra A thuộc C. Không có quy tắc đảo chiều hoặc tự thuộc.",
    ],
  },
  {
    number: "3.6",
    scenario: [
      "One call loads 30 messages. Each message then triggers a sender lookup. All senders fit into one batch.",
      "Một lần gọi lấy 30 tin. Mỗi tin gọi thêm một lần tìm người gửi. Mọi người gửi vừa một lô.",
    ],
    question: [
      "How many calls can batching save?",
      "Gom lô tiết kiệm bao nhiêu lần gọi?",
    ],
    options: [
      ["30", "30"],
      ["31", "31"],
      ["29", "29"],
    ],
    correctIndex: 2,
    explanation: [
      "31 calls become two, one for messages and one for senders. The initial message query still runs.",
      "Từ 31 còn hai lần, một lấy tin và một lấy người gửi. Vẫn phải truy vấn tin ban đầu.",
    ],
  },
  {
    number: "3.7",
    scenario: [
      "An event log holds 12 confirmed seats, a cancellation of 3 and a rejected request for 5.",
      "Nhật ký ghi 12 chỗ xác nhận, hủy 3 và từ chối yêu cầu đặt 5.",
    ],
    question: [
      "How many seats remain confirmed?",
      "Còn bao nhiêu chỗ xác nhận?",
    ],
    options: [
      ["14", "14"],
      ["12", "12"],
      ["9", "9"],
    ],
    correctIndex: 2,
    explanation: [
      "Only accepted changes affect confirmed seats. A rejection may be recorded for audit but does not reserve seats.",
      "Chỉ thay đổi được chấp nhận mới tác động số chỗ. Có thể ghi nhận lần từ chối để kiểm toán nhưng không giữ ghế.",
    ],
  },
  {
    number: "3.8",
    scenario: [
      "Three viewers and four films yield five observed viewer-film pairs.",
      "Ba người xem và bốn phim có năm cặp người–phim đã chấm điểm.",
    ],
    question: [
      "How many matrix entries are missing?",
      "Ma trận thiếu bao nhiêu ô?",
    ],
    options: [
      ["5", "5"],
      ["7", "7"],
      ["12", "12"],
    ],
    correctIndex: 1,
    explanation: [
      "There are 3 × 4 positions. Five are observed, so seven are unknown. Missing is different from a rating of zero.",
      "Có 3 × 4 vị trí. Năm vị trí có điểm nên bảy vị trí chưa biết. Thiếu điểm khác với điểm bằng không.",
    ],
  },

  {
    number: "4.1",
    scenario: [
      "A sorted file has block starts 10, 40 and 70.",
      "Tệp đã sắp có các khóa đầu khối 10, 40 và 70.",
    ],
    question: [
      "Which block could contain key 63?",
      "Khối nào có thể chứa khóa 63?",
    ],
    options: [
      ["10", "10"],
      ["40", "40"],
      ["70", "70"],
    ],
    correctIndex: 1,
    explanation: [
      "40 ≤ 63 < 70. The sparse index chooses the last start no greater than the key.",
      "40 ≤ 63 < 70. Chỉ mục thưa chọn mốc cuối không vượt quá khóa.",
    ],
  },
  {
    number: "4.1",
    scenario: [
      "An older file holds a value and a newer file holds its deletion marker.",
      "Tệp cũ giữ giá trị và tệp mới giữ dấu xóa.",
    ],
    question: [
      "What could happen if a partial merge drops the marker and leaves the older file visible?",
      "Nếu gộp một phần bỏ dấu xóa nhưng vẫn để tệp cũ hiển thị thì sao?",
    ],
    options: [
      ["The older file is removed automatically", "Tệp cũ tự biến mất"],
      [
        "The value remains hidden by sorting alone",
        "Thứ tự sắp xếp tự che giá trị",
      ],
      ["The deleted value reappears", "Giá trị bị xóa có thể hiện lại"],
    ],
    correctIndex: 2,
    explanation: [
      "A lookup may now reach the old value without seeing the delete. Check overlapping files and snapshots before removing markers.",
      "Lượt đọc có thể gặp giá trị cũ trước khi thấy dấu xóa. Kiểm tra tệp chồng lấn và ảnh chụp trước khi bỏ dấu.",
    ],
  },
  {
    number: "4.2",
    scenario: [
      "A root points to 100 internal pages. Each points to 100 leaves with 50 records each, all full.",
      "Gốc trỏ đến 100 trang trong. Mỗi trang trỏ đến 100 lá đầy, mỗi lá 50 bản ghi.",
    ],
    question: [
      "How many records fit in the leaves?",
      "Các lá chứa bao nhiêu bản ghi?",
    ],
    options: [
      ["500,000", "500.000"],
      ["5,000", "5.000"],
      ["10,000", "10.000"],
    ],
    correctIndex: 0,
    explanation: [
      "Multiply 100 × 100 × 50. Internal links do not count as leaf records.",
      "Nhân 100 × 100 × 50. Con trỏ ở trang trong không tính là bản ghi ở lá.",
    ],
  },
  {
    number: "4.2",
    scenario: [
      "A split updates two children and their parent. The machine crashes after one page reaches disk.",
      "Tách trang làm đổi hai trang con và trang cha. Máy sập sau khi mới ghi một trang.",
    ],
    question: [
      "Which mechanism supports recovery of incomplete page updates?",
      "Cơ chế nào hỗ trợ phục hồi thay đổi dang dở?",
    ],
    options: [
      ["A larger fan-out alone", "Chỉ tăng số nhánh"],
      ["A durable write-ahead log", "Nhật ký ghi trước đã lưu bền"],
      ["An additional secondary index", "Thêm chỉ mục phụ"],
    ],
    correctIndex: 1,
    explanation: [
      "The log preserves recovery information before modified pages reach disk. Tree shape alone cannot repair torn changes.",
      "Nhật ký lưu thông tin phục hồi trước khi ghi trang đã sửa. Hình dạng cây không tự sửa các thay đổi dang dở.",
    ],
  },
  {
    number: "4.3",
    scenario: [
      "Product A matches 10100 and product B matches 01001, left to right.",
      "Sản phẩm A khớp 10100 và B khớp 01001, đọc từ trái sang phải.",
    ],
    question: ["Which mask selects A or B?", "Mặt nạ chọn A hoặc B là gì?"],
    options: [
      ["11101", "11101"],
      ["00000", "00000"],
      ["10101", "10101"],
    ],
    correctIndex: 0,
    explanation: [
      "Bitwise OR retains each position set in either input. AND would require both products on the same row.",
      "OR giữ mọi vị trí có ít nhất một bit 1. AND đòi hỏi cùng dòng khớp cả hai sản phẩm.",
    ],
  },
  {
    number: "4.3",
    scenario: [
      "A cube stores only daily revenue per store.",
      "Khối chỉ giữ doanh thu ngày theo cửa hàng.",
    ],
    question: [
      "Which query requires additional detail?",
      "Truy vấn nào cần thêm chi tiết?",
    ],
    options: [
      ["Monthly revenue per store", "Doanh thu tháng mỗi cửa hàng"],
      ["Daily revenue across all stores", "Doanh thu ngày toàn hệ thống"],
      [
        "Revenue by product within a store",
        "Doanh thu từng sản phẩm trong cửa hàng",
      ],
    ],
    correctIndex: 2,
    explanation: [
      "Product identity was discarded. The other totals can be summed across days or stores for these additive amounts.",
      "Định danh sản phẩm đã bị bỏ. Hai tổng kia cộng được theo ngày hoặc cửa hàng vì doanh thu ở đây có tính cộng.",
    ],
  },
  {
    number: "4.4",
    scenario: [
      "Two documents both contain data and systems.",
      "Hai tài liệu đều chứa data và systems.",
    ],
    question: [
      "What extra evidence lets an index check the exact phrase data systems without opening the documents?",
      "Dữ liệu gì giúp kiểm tra đúng cụm data systems ngay trong chỉ mục?",
    ],
    options: [
      ["Document length alone", "Chỉ độ dài tài liệu"],
      ["Token positions", "Vị trí từng từ"],
      ["Embedding dimensions", "Số chiều vector"],
    ],
    correctIndex: 1,
    explanation: [
      "Adjacent ordered positions establish the phrase. Shared terms alone do not establish adjacency.",
      "Vị trí liền nhau đúng thứ tự xác nhận cụm từ. Có cùng từ chưa chứng minh chúng đứng cạnh nhau.",
    ],
  },
  {
    number: "4.4",
    scenario: [
      "A flat scan and an approximate search use the same metric. They share 18 of the top 20 results.",
      "Quét phẳng và tìm gần đúng dùng chung độ đo, trùng 18 trong 20 kết quả đầu.",
    ],
    question: ["What is recall@20?", "Recall@20 bằng bao nhiêu?"],
    options: [
      ["90%", "90%"],
      ["10%", "10%"],
      ["18%", "18%"],
    ],
    correctIndex: 0,
    explanation: [
      "18 divided by 20 is 90%. This measures agreement with the exact baseline, not user satisfaction.",
      "18 chia 20 là 90%. Đây là mức khớp kết quả chính xác, chưa cho biết người dùng có hài lòng không.",
    ],
  },
];
export function practice(lessons: Lesson[], lang: "en" | "vi") {
  const k = lang === "vi" ? 1 : 0;
  const byNumber = new Map(lessons.map((l) => [l.number, l]));
  const questions: QuizQuestion[] = exercises
    .filter((q) => byNumber.has(q.number))
    .map((q, i) => ({
      id: "apply-" + q.number + "-" + i,
      lessonId: byNumber.get(q.number)!.id,
      scenario: q.scenario[k],
      question: q.question[k],
      options: q.options.map((p) => p[k]),
      correctIndex: q.correctIndex,
      explanation: q.explanation[k],
    }));
  const cards: Flashcard[] = Object.entries(foundationWords)
    .filter(([, w]) => w.added && byNumber.has(w.number))
    .map(([word, w]) => {
      const lesson = byNumber.get(w.number)!;
      return {
        id: "recall-" + word,
        lessonId: lesson.id,
        topic: lesson.title,
        front: w.example.replace(new RegExp(word, "i"), "_____"),
        back: word + " · " + (k ? w.meaning : w.definition),
        memoryHook: w.example,
      };
    });
  return { questions, cards };
}

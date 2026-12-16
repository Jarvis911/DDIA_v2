type Pair = [string, string];
export type FieldNote = {
  page: string;
  kind: "flow" | "fork" | "tail" | "bars" | "join" | "star" | "matrix";
  nodes: [string, string, string];
  title: Pair;
  prompt: Pair;
  answer: Pair;
};
export const fieldNotes: Record<string, FieldNote> = {
  "1.1": {
    page: "1–3",
    kind: "fork",
    nodes: ["Orders", "Search", "Reports"],
    title: ["One write, two readers", "Một lần ghi, hai nhu cầu đọc"],
    prompt: [
      "A store needs keyword search and daily revenue. When a customer cancels an order, which system decides whether the cancellation succeeded?",
      "Cửa hàng cần tìm theo từ khóa và tính doanh thu ngày. Khi khách hủy đơn, hệ thống nào quyết định việc hủy đã thành công?",
    ],
    answer: [
      "The order service commits the cancellation. Search and reports may catch up later. Give each downstream reader a freshness target and a way to replay missed changes.",
      "Dịch vụ đơn hàng xác nhận hủy sau khi ghi thành công. Tìm kiếm và báo cáo có thể cập nhật sau. Đặt giới hạn độ trễ và cách phát lại thay đổi bị bỏ sót cho từng bên đọc.",
    ],
  },
  "1.2": {
    page: "6–9 · Fig. 1-1",
    kind: "flow",
    nodes: ["OLTP", "ETL", "Warehouse"],
    title: ["The report that slows checkout", "Báo cáo làm chậm thanh toán"],
    prompt: [
      "A buyer needs one order. Finance needs a year of sales across stores. Why can adding an index for the buyer leave checkout slow during reporting?",
      "Người mua cần xem một đơn. Kế toán cần doanh số cả năm của mọi cửa hàng. Vì sao thêm chỉ mục tìm đơn vẫn có thể khiến thanh toán chậm lúc chạy báo cáo?",
    ],
    answer: [
      "An annual scan still competes for CPU and disk. Extract changes into a warehouse, then show the latest import time. Ask finance how late the numbers can be before choosing the refresh interval.",
      "Quét cả năm vẫn tranh CPU và đĩa. Chuyển thay đổi sang kho phân tích và hiển thị thời điểm nhập gần nhất. Hỏi kế toán chấp nhận số liệu trễ bao lâu trước khi đặt lịch làm mới.",
    ],
  },
  "1.3": {
    page: "10–11",
    kind: "fork",
    nodes: ["DB · v9", "Cache · v8", "Index · v9"],
    title: ["Which price is binding?", "Giá nào có hiệu lực?"],
    prompt: [
      "Checkout reads version 9 from the authoritative price table. The product page still shows version 8. Would copying the cache back into the database fix the discrepancy?",
      "Thanh toán đọc phiên bản 9 từ bảng giá chuẩn. Trang sản phẩm vẫn hiện bản 8. Ghi cache ngược vào cơ sở dữ liệu có giải quyết được không?",
    ],
    answer: [
      "That would overwrite the newer price. Refresh the stale copy from its source and revalidate the price before charging. Test whether you can rebuild the cache from scratch.",
      "Làm vậy sẽ ghi đè giá mới. Nạp lại bản cũ từ nguồn chuẩn và xác nhận giá trước khi thu tiền. Thử dựng lại toàn bộ cache từ đầu.",
    ],
  },
  "1.4": {
    page: "14–17",
    kind: "fork",
    nodes: ["S3", "Compute A", "Compute B"],
    title: [
      "Snowflake and shared storage",
      "Snowflake và kho lưu trữ dùng chung",
    ],
    prompt: [
      "The chapter describes Snowflake using S3. If the finance team adds a temporary compute cluster, must it first duplicate the entire warehouse?",
      "Sách mô tả Snowflake dùng S3. Nếu phòng tài chính thêm cụm tính toán tạm thời, có phải sao chép toàn bộ kho trước không?",
    ],
    answer: [
      "Both clusters can read shared durable data. A new cluster may still have cold caches and pay for remote reads. Compare total cost per report, including idle time and data movement.",
      "Hai cụm có thể đọc chung dữ liệu lưu bền. Cụm mới vẫn có thể thiếu cache và tốn chi phí đọc từ xa. So tổng chi phí mỗi báo cáo, gồm cả thời gian nhàn rỗi và truyền dữ liệu.",
    ],
  },
  "1.5": {
    page: "19–21",
    kind: "flow",
    nodes: ["Client", "Network", "Region B"],
    title: ["A second region for whom?", "Thêm vùng cho ai?"],
    prompt: [
      "One machine easily holds the dataset, but distant customers wait for every round trip. Would a larger machine solve that delay?",
      "Một máy chứa đủ dữ liệu nhưng khách ở xa phải chờ mỗi lượt trao đổi. Nâng cấu hình máy có giải quyết độ trễ đó không?",
    ],
    answer: [
      "Measure network time separately from processing. A nearby replica may shorten reads, but now you must decide how much lag is acceptable and how to handle a partition.",
      "Tách thời gian mạng khỏi thời gian xử lý. Bản sao gần khách giúp đọc nhanh hơn nhưng cần xác định độ trễ đồng bộ chấp nhận được và cách xử lý khi mạng bị chia cắt.",
    ],
  },
  "1.6": {
    page: "24–25",
    kind: "flow",
    nodes: ["Records", "Score", "Decision"],
    title: [
      "A loan refusal nobody can explain",
      "Khoản vay bị từ chối mà không rõ lý do",
    ],
    prompt: [
      "A lender corrects a customer record after an appeal. Its scoring pipeline still uses yesterday’s data. Has the correction reached the person affected?",
      "Bên cho vay sửa hồ sơ sau khiếu nại nhưng quy trình chấm điểm vẫn dùng dữ liệu hôm qua. Việc sửa đã giúp người bị ảnh hưởng chưa?",
    ],
    answer: [
      "Trace the change through features, score and final decision. Assign someone authority to revisit the refusal. A corrected row alone does not reverse its consequences.",
      "Theo dấu thay đổi qua đặc trưng, điểm và quyết định cuối. Giao quyền xét lại cho người chịu trách nhiệm. Sửa một dòng dữ liệu chưa làm thay đổi hậu quả của quyết định cũ.",
    ],
  },
  "2.1": {
    page: "1–4 · Fig. 2-2",
    kind: "fork",
    nodes: ["X · Posts", "Feed A", "Feed B"],
    title: [
      "X and the cost of a fresh timeline",
      "X và chi phí cập nhật bảng tin",
    ],
    prompt: [
      "The book models 2 million feed queries per second across 200 accounts each, versus 5,800 posts per second reaching 200 followers each. Where does the work move?",
      "Sách giả định 2 triệu truy vấn bảng tin mỗi giây, mỗi truy vấn tra 200 tài khoản. Phương án khác có 5.800 bài mỗi giây, mỗi bài đến 200 người. Tải chuyển đi đâu?",
    ],
    answer: [
      "Polling requires 400 million author lookups/s. Precomputation needs about 1.16 million feed insertions/s. These operations have different costs. For stars with millions of followers, merge their posts on read to avoid bursts of writes.",
      "Đọc định kỳ cần 400 triệu lượt tra tác giả/giây. Tính trước cần khoảng 1,16 triệu lượt chèn/giây. Chi phí mỗi loại thao tác khác nhau. Với người có hàng triệu người theo dõi, ghép bài khi đọc để tránh ghi dồn dập.",
    ],
  },
  "2.2": {
    page: "8–10 · Fig. 2-6",
    kind: "tail",
    nodes: ["p50", "p99", "p99.9"],
    title: ["Why Amazon watched the tail", "Vì sao Amazon theo dõi phần đuôi"],
    prompt: [
      "In the example, Amazon monitored p99.9 for internal services. Why invest in the slowest one request per thousand when the median looks healthy?",
      "Trong ví dụ, Amazon theo dõi p99,9 cho dịch vụ nội bộ. Vì sao quan tâm một yêu cầu chậm nhất trong mỗi nghìn lượt khi trung vị vẫn tốt?",
    ],
    answer: [
      "Customers with long purchase histories can be expensive to serve and valuable to retain. Break down slow requests by account size. The chapter also reports diminishing returns at p99.99 for this workload.",
      "Khách có lịch sử mua dài có thể vừa tốn tài nguyên vừa đáng giữ chân. Phân nhóm yêu cầu chậm theo quy mô tài khoản. Sách cũng ghi nhận tối ưu đến p99,99 không còn đáng chi phí với tải này.",
    ],
  },
  "2.3": {
    page: "11–16",
    kind: "fork",
    nodes: ["Release", "Replica A", "Replica B"],
    title: ["Two replicas, one fault", "Hai bản sao, cùng một lỗi"],
    prompt: [
      "Both replicas run the same release. One malformed request crashes both. Why did redundancy fail to keep the service available?",
      "Hai bản sao chạy cùng phiên bản. Một yêu cầu sai định dạng làm cả hai sập. Vì sao dự phòng không giữ được dịch vụ?",
    ],
    answer: [
      "Both share a software fault. Test the failure mode you expect redundancy to cover. Stage releases, isolate bad inputs and verify rollback before exposing every replica.",
      "Hai bản cùng mang một lỗi phần mềm. Kiểm thử đúng loại sự cố mà dự phòng cần chịu được. Triển khai từng phần, cô lập đầu vào lỗi và thử hoàn tác trước khi nâng cấp toàn bộ.",
    ],
  },
  "2.4": {
    page: "17–20",
    kind: "bars",
    nodes: ["1×", "2×", "4×"],
    title: ["Same request rate, different load", "Cùng số yêu cầu, khác tải"],
    prompt: [
      "Suppose posts per second stay flat but followers per post double and then quadruple. What happens to a precomputed feed if capacity stays fixed?",
      "Giả sử số bài mỗi giây giữ nguyên nhưng số người theo dõi mỗi bài tăng gấp đôi rồi gấp bốn. Bảng tin tính trước sẽ ra sao nếu công suất không đổi?",
    ],
    answer: [
      "The bars show relative delivery work. A queue grows when arrivals exceed service capacity. Measure delay at fixed resources, then measure the extra resources needed to restore the target.",
      "Các cột biểu diễn lượng việc phân phối tương đối. Hàng đợi tăng khi lượng việc đến vượt khả năng xử lý. Đo độ trễ khi giữ nguyên tài nguyên, rồi đo lượng tài nguyên cần thêm để đạt lại mục tiêu.",
    ],
  },
  "2.5": {
    page: "20–24",
    kind: "flow",
    nodes: ["v1", "v1 + v2", "v2"],
    title: ["The release that must roll back", "Bản phát hành phải quay lui"],
    prompt: [
      "Half the servers have upgraded when an incident forces rollback. New servers have already written a new field. What must the old version still do?",
      "Sự cố buộc quay lui khi mới nâng cấp nửa số máy. Máy mới đã ghi thêm trường dữ liệu. Phiên bản cũ cần làm được gì?",
    ],
    answer: [
      "Test old readers against new records and check that edits preserve unknown fields. Automate rollback and document who can run it. A change is easier to operate when the reverse path is rehearsed.",
      "Thử cho bản cũ đọc bản ghi mới và kiểm tra khi sửa có giữ trường lạ không. Tự động hóa quay lui và ghi rõ ai được phép chạy. Một thay đổi dễ vận hành hơn khi đã diễn tập đường lui.",
    ],
  },
  "3.1": {
    page: "5–7 · Fig. 3-1, 3-2",
    kind: "fork",
    nodes: ["Profile", "Positions", "Education"],
    title: [
      "A LinkedIn résumé in one read",
      "Đọc hồ sơ LinkedIn trong một lần",
    ],
    prompt: [
      "A profile contains many jobs and schools. When does embedding both lists in one JSON document pay off?",
      "Hồ sơ có nhiều công việc và trường học. Khi nào nhúng cả hai danh sách trong một tài liệu JSON có lợi?",
    ],
    answer: [
      "When the whole profile is usually read together, one document keeps related fields close. If you also need every graduate of one school, reconsider the query direction and shared identities.",
      "Khi thường đọc cả hồ sơ, một tài liệu giúp dữ liệu liên quan nằm gần nhau. Nếu cần tìm mọi cựu sinh viên của một trường, hãy xét thêm chiều truy vấn ngược và định danh dùng chung.",
    ],
  },
  "3.2": {
    page: "11–13 · Fig. 3-3, 3-4",
    kind: "join",
    nodes: ["Person", "Position", "Company"],
    title: ["Who worked at this company?", "Ai từng làm tại công ty này?"],
    prompt: [
      "A company changes its name. Thousands of profiles list it. How can both the company page and the profiles stay consistent?",
      "Một công ty đổi tên. Hàng nghìn hồ sơ nhắc đến công ty. Làm sao trang công ty và hồ sơ cùng nhất quán?",
    ],
    answer: [
      "Store the current name once. Link employment records to stable company and person IDs and index both directions. Keep separate historical names if the business needs them.",
      "Lưu tên hiện tại ở một nơi. Liên kết quá trình công tác bằng ID ổn định của công ty và cá nhân, tạo chỉ mục hai chiều. Lưu riêng tên lịch sử nếu nghiệp vụ yêu cầu.",
    ],
  },
  "3.3": {
    page: "14–16 · Fig. 3-5",
    kind: "star",
    nodes: ["Sale", "Product", "Date"],
    title: ["A basket with three products", "Giỏ hàng có ba sản phẩm"],
    prompt: [
      "A receipt has three product lines. At one fact row per line, does counting rows tell you how many customers checked out?",
      "Một hóa đơn có ba dòng sản phẩm. Nếu mỗi dòng là một bản ghi sự kiện, đếm dòng có cho biết số khách thanh toán không?",
    ],
    answer: [
      "Three rows can describe one receipt and one customer. Define the grain first. Sum line amounts for sales and count distinct receipt IDs for transactions. Never repeat the entire receipt total on each line.",
      "Ba dòng có thể cùng một hóa đơn và một khách. Chốt đơn vị của mỗi dòng trước. Cộng tiền từng dòng để tính doanh số, đếm mã hóa đơn riêng biệt để tính số giao dịch. Tránh lặp tổng hóa đơn ở mỗi dòng.",
    ],
  },
  "3.4": {
    page: "23–29 · Fig. 3-6",
    kind: "flow",
    nodes: ["Lucy", "Idaho", "USA"],
    title: ["From the United States to Europe", "Từ Hoa Kỳ đến châu Âu"],
    prompt: [
      "A birthplace can be a city, state or country. How do you find people born in the US who now live in Europe without assuming a fixed depth?",
      "Nơi sinh có thể là thành phố, bang hay quốc gia. Làm sao tìm người sinh tại Mỹ đang sống ở châu Âu nếu số tầng địa lý thay đổi?",
    ],
    answer: [
      "Follow BORN_IN and LIVES_IN separately, then traverse zero or more WITHIN edges on each path. Zero matters when the stored location is already the target. SQL can express this with recursive queries.",
      "Theo riêng hai cạnh BORN_IN và LIVES_IN, rồi đi qua từ 0 cạnh WITHIN trở lên ở mỗi nhánh. Cần cho phép 0 khi địa điểm đã là đích. SQL cũng làm được bằng truy vấn đệ quy.",
    ],
  },
  "3.5": {
    page: "34–37 · Fig. 3-7",
    kind: "flow",
    nodes: ["Idaho", "USA", "N. America"],
    title: ["Two facts imply a third", "Hai sự kiện suy ra quan hệ thứ ba"],
    prompt: [
      "Idaho lies in the United States, which lies in North America. How does Datalog derive a relationship nobody entered directly?",
      "Idaho thuộc Hoa Kỳ, Hoa Kỳ thuộc Bắc Mỹ. Datalog suy ra quan hệ chưa ai nhập trực tiếp bằng cách nào?",
    ],
    answer: [
      "Seed a relation with direct containment, then extend known paths by one edge until no new pairs appear. This derives Idaho within North America. SPARQL can express reachability with a property path.",
      "Khởi tạo quan hệ từ các cặp bao chứa trực tiếp. Nối thêm một cạnh vào đường đã biết đến khi không còn cặp mới. Từ đó suy ra Idaho thuộc Bắc Mỹ. SPARQL có thể truy vấn đường đi bằng property path.",
    ],
  },
  "3.6": {
    page: "38–41 · Ex. 3-13",
    kind: "fork",
    nodes: ["Message", "Sender", "Reply"],
    title: [
      "A chat screen asks for 50 messages",
      "Màn hình chat yêu cầu 50 tin",
    ],
    prompt: [
      "The client requests a nested sender and the message being replied to. Does a single GraphQL request imply a single database query?",
      "Máy khách yêu cầu cả người gửi và tin đang được trả lời dưới dạng lồng nhau. Một yêu cầu GraphQL có đồng nghĩa một truy vấn cơ sở dữ liệu?",
    ],
    answer: [
      "The response follows the requested shape. A resolver might still fetch each sender separately. Trace database calls and batch repeated IDs before changing the stored schema.",
      "Phản hồi có cấu trúc theo yêu cầu. Hàm phân giải vẫn có thể truy vấn từng người gửi riêng. Đo số lần gọi cơ sở dữ liệu và gom các ID lặp trước khi đổi cấu trúc lưu trữ.",
    ],
  },
  "3.7": {
    page: "41–44 · Fig. 3-8",
    kind: "fork",
    nodes: ["Events", "Seats", "Badges"],
    title: ["A conference changes rooms", "Hội nghị đổi phòng"],
    prompt: [
      "Assume 100 seats, 80 confirmed places, 5 cancellations and a move to a 90-seat room. How many seats remain if there are no other holds?",
      "Giả sử phòng có 100 ghế, 80 chỗ đã xác nhận, 5 chỗ bị hủy rồi chuyển sang phòng 90 ghế. Còn bao nhiêu ghế nếu không có chỗ giữ trước khác?",
    ],
    answer: [
      "90 − (80 − 5) = 15. Replay capacity changes as well as bookings. Derive badges separately. A lagging availability display should never be the only authority for confirming the final seat.",
      "90 − (80 − 5) = 15. Phát lại cả thay đổi sức chứa và đặt chỗ. Tạo danh sách in thẻ riêng. Khi xác nhận ghế cuối, không nên chỉ dựa vào số ghế hiển thị có thể đã trễ.",
    ],
  },
  "3.8": {
    page: "45–47 · Fig. 3-9",
    kind: "matrix",
    nodes: ["A", "B", "C"],
    title: ["The missing movie rating", "Ô điểm phim bị bỏ trống"],
    prompt: [
      "Pivot ratings into a matrix with users as rows and movies as columns. A viewer rated A and C but skipped B. What value belongs in the gap?",
      "Xoay bảng đánh giá thành ma trận với mỗi dòng là người xem, mỗi cột là phim. Một người đã chấm A và C nhưng bỏ qua B. Ô trống nên mang giá trị gì?",
    ],
    answer: [
      "Preserve the missing observation. On a 1–5 scale, treating an unseen movie as a zero invents a dislike. Keep a mask or sparse representation so training can distinguish missing ratings.",
      "Giữ trạng thái chưa quan sát. Với thang 1–5, điền 0 cho phim chưa xem là tự gán ý chê. Dùng mặt nạ hoặc biểu diễn thưa để khi huấn luyện vẫn phân biệt được điểm bị thiếu.",
    ],
  },

  "4.1": {
    page: "4–9 · Fig. 4-2–4-4",
    kind: "flow",
    nodes: ["RAM", "SSTable", "Merge"],
    title: ["Looking for an absent key", "Tìm một khóa chưa từng được ghi"],
    prompt: [
      "The memtable lacks k. Five of six SSTable filters are negative and one is positive. Without further pruning, how many files need a data lookup?",
      "Memtable không có khóa k. Trong sáu SSTable, năm bộ lọc trả âm tính và một bộ lọc trả dương tính. Cần kiểm tra dữ liệu của bao nhiêu tệp nếu không có chỉ mục phụ nào khác?",
    ],
    answer: [
      "One file remains a candidate. If its block lacks k, that was a false positive. The benefit is the five lookups avoided.",
      "Chỉ một tệp còn là ứng viên. Nếu đọc khối mà vẫn không có k, đó là dương tính giả. Giá trị của bộ lọc nằm ở năm lần tra cứu đã tránh được.",
    ],
  },
  "4.2": {
    page: "11–14 · Fig. 4-5, 4-6",
    kind: "flow",
    nodes: ["Root", "200–300", "250–270"],
    title: [
      "Does every update to a full page split it?",
      "Trang đã đầy thì cập nhật luôn phải tách trang?",
    ],
    prompt: [
      "On a full leaf, one operation replaces a value with an equal-sized value. Another adds a new key. Assume in-place updates and no extra versions. Which needs more space?",
      "Cùng một trang lá đầy, thao tác thứ nhất sửa giá trị có cùng độ dài, thao tác thứ hai chèn khóa mới. Giả sử cây ghi đè tại chỗ và không lưu thêm phiên bản. Thao tác nào cần thêm không gian?",
    ],
    answer: [
      "The insert needs another entry and may split the page. The same-size replacement can reuse space. Record the insert/update mix when comparing engines.",
      "Chèn khóa mới cần chỗ cho mục mới và có thể gây tách trang. Sửa cùng độ dài có thể dùng lại chỗ cũ. Vì vậy tỷ lệ chèn và cập nhật là thông tin cần có khi so hai bộ máy lưu trữ.",
    ],
  },
  "4.3": {
    page: "23–30 · Fig. 4-7–4-9",
    kind: "flow",
    nodes: ["10110", "AND 01110", "00110"],
    title: [
      "Filtering product and store with five bits",
      "Lọc sản phẩm và cửa hàng bằng năm bit",
    ],
    prompt: [
      "Read left to right, one position per row. The first bitmap marks a product and the second a store. Which rows satisfy both?",
      "Đọc từ trái sang phải, mỗi vị trí là một dòng. Dãy đầu đánh dấu sản phẩm cần tìm, dãy sau đánh dấu cửa hàng. Dòng nào thỏa cả hai?",
    ],
    answer: [
      "Only rows 3 and 4 have both bits set. Sum the amounts at those positions. OR would also include rows meeting just one condition.",
      "Chỉ dòng 3 và 4 có bit 1 ở cả hai dãy. Đọc số tiền tại hai vị trí đó rồi cộng. Nếu dùng OR, bạn sẽ lấy cả những dòng chỉ thỏa một điều kiện.",
    ],
  },
  "4.4": {
    page: "34–37 · Fig. 4-11",
    kind: "fork",
    nodes: ["Query", "IVF", "HNSW"],
    title: [
      "The closest result across a cluster boundary",
      "Kết quả gần nhất ở bên kia ranh giới cụm",
    ],
    prompt: [
      "IVF probes only the cluster with the nearest centroid. Could a point in another cluster be closer than every point in the chosen cluster?",
      "IVF chỉ tìm trong cụm có tâm gần truy vấn nhất. Một điểm ở cụm bên cạnh có thể gần truy vấn hơn mọi điểm trong cụm đã chọn không?",
    ],
    answer: [
      "Yes. Centroid distance does not rank every individual point. Probe more clusters and compare recall@k and response time on the same queries before adding hardware.",
      "Có. Khoảng cách đến tâm không quyết định thứ tự từng điểm. Thử mở rộng số cụm, đo lại recall@k và thời gian phản hồi trên cùng tập truy vấn trước khi tăng tài nguyên.",
    ],
  },
};

type Pair = [english: string, vietnamese: string];
interface Unit {
  title: Pair;
  takeaway: Pair;
  ideas: { word: string; vi: string; definition: Pair; example: string }[];
  question: Pair;
  good: Pair;
  bad: Pair;
  reason: Pair;
  setup: Pair;
  result: Pair;
}
export const units: Record<number, Unit[]> = {
  "4": [
    {
      title: ["Write paths and LSM trees", "Đường ghi và cây LSM"],
      takeaway: [
        "An LSM tree batches updates in memory and flushes sorted runs. Fast sequential writes shift work to reads and background merging.",
        "Cây LSM gom cập nhật trong bộ nhớ rồi ghi thành các đợt đã sắp xếp. Ghi tuần tự nhanh hơn nhưng tăng việc khi đọc và gộp nền.",
      ],
      ideas: [
        {
          word: "memtable",
          vi: "bảng trong bộ nhớ",
          definition: [
            "A sorted buffer of recent writes, often protected by a recovery log.",
            "Bộ đệm có thứ tự cho dữ liệu mới ghi, thường đi kèm nhật ký phục hồi.",
          ],
          example: "A full memtable is flushed to an SSTable.",
        },
        {
          word: "compaction",
          vi: "gộp tệp",
          definition: [
            "Merging sorted files to remove obsolete versions when safe.",
            "Gộp tệp đã sắp xếp để loại phiên bản cũ khi an toàn.",
          ],
          example:
            "Background compaction competes with reads for disk bandwidth.",
        },
      ],
      question: [
        "A delete marker hides a value in an older run. When can it be discarded?",
        "Dấu xóa che giá trị ở tệp cũ. Khi nào có thể bỏ dấu này?",
      ],
      good: [
        "After ruling out older visible copies",
        "Khi chắc chắn bản cũ không thể xuất hiện lại",
      ],
      bad: ["At the next flush", "Ngay lần ghi tệp kế tiếp"],
      reason: [
        "Removing the marker too soon can resurrect the value. Check overlapping runs and active snapshots.",
        "Bỏ dấu sớm có thể làm giá trị cũ hiện lại. Cần kiểm tra các tệp chồng lấn và ảnh chụp còn hiệu lực.",
      ],
      setup: [
        "Three runs hold k=2, k=5, then a deletion. A lookup checks newest first.",
        "Ba tệp lần lượt chứa k=2, k=5 rồi dấu xóa. Tra cứu từ tệp mới nhất.",
      ],
      result: [
        "Stop at the deletion. A Bloom filter can skip runs that definitely lack k, but a positive still needs a lookup.",
        "Dừng ở dấu xóa. Bộ lọc Bloom giúp bỏ qua tệp chắc chắn không có k, nhưng kết quả dương vẫn cần tra.",
      ],
    },
    {
      title: ["B-trees and secondary indexes", "Cây B và chỉ mục phụ"],
      takeaway: [
        "A B-tree descends through pages to a leaf. Page splits, logging and extra indexes all affect writes. Compare tail latency with an LSM under sustained load.",
        "Cây B đi qua các trang đến lá. Tách trang, ghi nhật ký và cập nhật chỉ mục đều ảnh hưởng tốc độ ghi. So sánh độ trễ đuôi với LSM dưới tải liên tục.",
      ],
      ideas: [
        {
          word: "secondary index",
          vi: "chỉ mục phụ",
          definition: [
            "An alternative lookup path to records, often via primary keys.",
            "Đường tra cứu khác đến bản ghi, thường qua khóa chính.",
          ],
          example: "A secondary index supports email lookups.",
        },
        {
          word: "covering index",
          vi: "chỉ mục bao phủ",
          definition: [
            "An index containing all fields required by a particular query.",
            "Chỉ mục có đủ trường mà một truy vấn cần.",
          ],
          example: "A covering index can avoid fetching the base row.",
        },
      ],
      question: [
        "Filter one tenant by an interval of dates. Which composite key gives a contiguous range?",
        "Lọc một khách thuê trong khoảng ngày. Khóa nào tạo khoảng liên tục?",
      ],
      good: ["(tenant, date)", "(khách thuê, ngày)"],
      bad: ["(date, tenant)", "(ngày, khách thuê)"],
      reason: [
        "Equality on the leading key groups that tenant’s dates together. Adding payload columns may save reads but costs space and writes.",
        "Điều kiện bằng trên khóa đầu gom ngày của một khách. Thêm cột có thể giảm đọc nhưng tốn chỗ và tăng ghi.",
      ],
      setup: [
        "An index on (city, date) stores Hanoi days 1–3 then Hue days 1–3.",
        "Chỉ mục (thành phố, ngày) lưu Hà Nội ngày 1–3 rồi Huế ngày 1–3.",
      ],
      result: [
        "Hanoi days 2–3 form one interval. Day 2 across both cities is split into two intervals.",
        "Hà Nội ngày 2–3 là một khoảng. Ngày 2 cho cả hai thành phố nằm ở hai khoảng.",
      ],
    },
    {
      title: ["Analytical storage", "Lưu trữ phân tích"],
      takeaway: [
        "Cloud warehouses can scale compute separately from storage. Reading compressed columns, compiling operators and processing vectors reduce work for scans.",
        "Kho phân tích đám mây có thể mở rộng tính toán riêng với lưu trữ. Đọc cột nén, biên dịch toán tử và xử lý theo vector giảm chi phí quét.",
      ],
      ideas: [
        {
          word: "columnar storage",
          vi: "lưu trữ theo cột",
          definition: [
            "A layout that groups values of the same field together.",
            "Cách bố trí gom các giá trị cùng trường.",
          ],
          example: "Columnar storage lets us skip unused fields.",
        },
        {
          word: "data cube",
          vi: "khối dữ liệu",
          definition: [
            "An aggregate organized by combinations of dimensions.",
            "Dữ liệu tổng hợp theo nhiều tổ hợp chiều.",
          ],
          example: "The data cube stores totals by region and month.",
        },
      ],
      question: [
        "A dashboard repeatedly sums sales by region and day. It can lag one hour. What reduces repeated scans?",
        "Bảng điều khiển liên tục cộng doanh số theo vùng và ngày, chấp nhận trễ một giờ. Làm sao giảm quét?",
      ],
      good: ["Refresh grouped totals hourly", "Làm mới tổng theo nhóm mỗi giờ"],
      bad: [
        "Read all columns into RAM for each request",
        "Đọc mọi cột vào RAM mỗi lượt",
      ],
      reason: [
        "A data cube precomputes selected groupings. Each additional dimension can multiply storage and refresh costs.",
        "Khối dữ liệu tính trước các nhóm đã chọn. Mỗi chiều bổ sung có thể nhân chi phí lưu và làm mới.",
      ],
      setup: [
        "A table has 100 equal-width columns. A report sums one measure grouped by one dimension.",
        "Bảng có 100 cột cùng độ rộng. Báo cáo cộng một số đo theo một chiều.",
      ],
      result: [
        "Reading two columns needs about 2% of raw field bytes. Compression, metadata and vectorized execution affect actual time.",
        "Đọc hai cột cần khoảng 2% byte dữ liệu thô. Nén, siêu dữ liệu và thực thi theo vector ảnh hưởng thời gian thực.",
      ],
    },
    {
      title: ["Search beyond exact keys", "Tìm kiếm ngoài khóa chính xác"],
      takeaway: [
        "Spatial indexes prune regions, text indexes match tokens and vector indexes retrieve nearby representations. Choose a distance that fits the task.",
        "Chỉ mục không gian loại vùng, chỉ mục văn bản khớp từ và chỉ mục vector tìm biểu diễn gần nhau. Chọn khoảng cách phù hợp bài toán.",
      ],
      ideas: [
        {
          word: "inverted index",
          vi: "chỉ mục đảo",
          definition: [
            "A mapping from terms to documents containing them.",
            "Ánh xạ từ thuật ngữ tới tài liệu chứa nó.",
          ],
          example: "The inverted index maps each token to a posting list.",
        },
        {
          word: "embedding",
          vi: "vector biểu diễn",
          definition: [
            "A learned numerical representation used for similarity search.",
            "Biểu diễn số học được học từ dữ liệu để so độ tương đồng.",
          ],
          example: "Each product description has an embedding.",
        },
      ],
      question: [
        "Find related descriptions even without shared words. What should you test first?",
        "Tìm mô tả liên quan dù không trùng từ. Nên thử gì trước?",
      ],
      good: [
        "Nearest neighbors in vector space",
        "Láng giềng gần trong không gian vector",
      ],
      bad: ["An exact prefix lookup", "Tra cứu tiền tố chính xác"],
      reason: [
        "Approximate search trades recall for speed. Measure missed matches against exact search and human relevance labels.",
        "Tìm gần đúng đổi độ bao phủ lấy tốc độ. Đo kết quả bỏ sót so với tìm chính xác và nhãn liên quan do người chấm.",
      ],
      setup: [
        "An exact and an approximate top-10 search share eight results.",
        "Hai truy vấn top 10 chính xác và gần đúng có tám kết quả chung.",
      ],
      result: [
        "Recall@10 is 8/10. This measures agreement with exact neighbors, not whether users like the results.",
        "Recall@10 là 8/10. Chỉ số đo mức trùng với láng giềng chính xác, chưa đo sự hài lòng.",
      ],
    },
  ],
  "5": [
    {
      title: ["Encoding and compatibility", "Mã hóa biểu diễn và tương thích"],
      takeaway: [
        "Encoding converts in-memory objects to bytes. Language-specific formats couple readers to a runtime. JSON and XML are portable but require explicit rules for numbers and binary data.",
        "Tuần tự hóa đổi đối tượng thành byte. Định dạng riêng gắn bên đọc với môi trường chạy. JSON và XML dễ trao đổi nhưng cần quy ước cho số và dữ liệu nhị phân.",
      ],
      ideas: [
        {
          word: "backward compatibility",
          vi: "tương thích ngược",
          definition: [
            "New readers can understand old data.",
            "Bên đọc mới hiểu dữ liệu cũ.",
          ],
          example: "Reading archived records requires backward compatibility.",
        },
        {
          word: "forward compatibility",
          vi: "tương thích xuôi",
          definition: [
            "Old readers can handle data from newer writers.",
            "Bên đọc cũ xử lý được dữ liệu từ bên ghi mới.",
          ],
          example:
            "Ignoring optional fields can support forward compatibility.",
        },
      ],
      question: [
        "An old client parses JSON numbers as doubles. How should a large 64-bit identifier travel?",
        "Ứng dụng cũ đọc số JSON dưới dạng số thực kép. Nên gửi mã 64 bit lớn ra sao?",
      ],
      good: ["A documented decimal string", "Chuỗi thập phân theo quy ước"],
      bad: ["A floating-point number", "Số thực dấu phẩy động"],
      reason: [
        "Beyond the safe integer range, distinct IDs can round to the same value. Agree on the representation before rollout.",
        "Ngoài khoảng số nguyên an toàn, các mã khác nhau có thể bị làm tròn thành cùng giá trị. Thống nhất cách biểu diễn trước khi triển khai.",
      ],
      setup: [
        "An XML document carries 9007199254740993 as text. A JSON client converts it to a double.",
        "Tài liệu XML mang 9007199254740993 dạng chữ. Máy khách JSON đổi nó thành số thực kép.",
      ],
      result: [
        "The client can obtain 9007199254740992. Binary formats also require agreement about numeric types.",
        "Máy khách có thể nhận 9007199254740992. Định dạng nhị phân cũng cần thống nhất kiểu số.",
      ],
    },
    {
      title: ["Protobuf and Avro", "Protobuf và Avro"],
      takeaway: [
        "Protocol Buffers uses numbered fields. Avro encodes values in writer schema order and resolves them against the reader schema. Both require evolution rules.",
        "Protocol Buffers đánh số trường. Avro ghi giá trị theo lược đồ bên ghi rồi đối chiếu với lược đồ bên đọc. Cả hai cần quy tắc tiến hóa.",
      ],
      ideas: [
        {
          word: "field tag",
          vi: "số hiệu trường",
          definition: [
            "A numeric identity for a field on the wire.",
            "Định danh số của trường trong thông điệp.",
          ],
          example: "Keep the field tag stable when renaming a Protobuf field.",
        },
        {
          word: "schema registry",
          vi: "kho quản lý lược đồ",
          definition: [
            "A catalog of versioned schemas identified by ID or subject.",
            "Danh mục lược đồ theo phiên bản và mã nhận diện hoặc chủ đề.",
          ],
          example:
            "The consumer retrieves the writer schema from a schema registry.",
        },
      ],
      question: [
        "A Protobuf field was removed. What should happen to its number?",
        "Một trường Protobuf đã bị xóa. Xử lý số hiệu thế nào?",
      ],
      good: ["Reserve it", "Đánh dấu dành riêng"],
      bad: ["Reuse it for another meaning", "Dùng lại cho ý nghĩa khác"],
      reason: [
        "Old bytes may be misinterpreted. In Avro, a reader adding a field needs a suitable default to read records missing it.",
        "Byte cũ có thể bị hiểu sai. Với Avro, bên đọc thêm trường cần giá trị mặc định thích hợp khi đọc bản ghi thiếu trường đó.",
      ],
      setup: [
        "A writer stores just name. A newer Avro reader expects name and locale with default vi.",
        "Bên ghi chỉ lưu name. Bên đọc Avro mới cần name và locale mặc định vi.",
      ],
      result: [
        "The reader supplies vi for missing locale. The default does not rewrite the original bytes.",
        "Bên đọc điền vi khi thiếu locale. Giá trị mặc định không sửa byte gốc.",
      ],
    },
    {
      title: ["Databases, REST and RPC", "Cơ sở dữ liệu, REST và RPC"],
      takeaway: [
        "Database rows can outlive many releases. REST and RPC also cross version boundaries, with additional uncertainty about network outcomes.",
        "Bản ghi có thể tồn tại qua nhiều lần phát hành. REST và RPC còn đối mặt với kết quả không chắc chắn qua mạng.",
      ],
      ideas: [
        {
          word: "rolling upgrade",
          vi: "nâng cấp cuốn chiếu",
          definition: [
            "Replacing instances gradually while versions coexist.",
            "Thay dần các máy khi nhiều phiên bản cùng hoạt động.",
          ],
          example: "Both versions serve traffic during a rolling upgrade.",
        },
        {
          word: "idempotency key",
          vi: "khóa chống xử lý lặp",
          definition: [
            "A stable identifier for retries of the same logical operation.",
            "Định danh ổn định cho các lần thử lại cùng thao tác.",
          ],
          example: "Retries reuse the payment idempotency key.",
        },
      ],
      question: [
        "An old service edits a new record. How can it protect unfamiliar fields?",
        "Dịch vụ cũ sửa bản ghi mới. Làm sao giữ trường chưa biết?",
      ],
      good: [
        "Patch only the fields it owns",
        "Chỉ sửa trường thuộc trách nhiệm của nó",
      ],
      bad: [
        "Rewrite the entire decoded object",
        "Ghi đè toàn bộ đối tượng đã đọc",
      ],
      reason: [
        "A lossy decode and re-encode can silently remove new fields even when reading succeeds.",
        "Giải mã rồi mã hóa lại có thể làm mất trường mới dù lần đọc vẫn thành công.",
      ],
      setup: [
        "A REST request to create order 92 times out. A retry carries the same operation key.",
        "Yêu cầu REST tạo đơn 92 hết hạn. Lần thử lại mang cùng khóa thao tác.",
      ],
      result: [
        "If the service stored the result atomically with the order it can return order 92 again. RPC needs the same care.",
        "Nếu dịch vụ lưu kết quả cùng đơn một cách nguyên tử, nó có thể trả lại đơn 92. RPC cũng cần xử lý tương tự.",
      ],
    },
    {
      title: ["Workflows and events", "Quy trình và sự kiện"],
      takeaway: [
        "Durable execution records progress across crashes. Asynchronous brokers decouple participants in time, so old event versions may arrive long after deployment.",
        "Thực thi bền vững ghi tiến độ qua sự cố. Môi giới bất đồng bộ tách thời điểm hoạt động của các bên nên sự kiện cũ có thể đến rất muộn.",
      ],
      ideas: [
        {
          word: "workflow",
          vi: "quy trình xử lý",
          definition: [
            "A sequence of coordinated steps with recorded outcomes.",
            "Chuỗi bước phối hợp có ghi nhận kết quả.",
          ],
          example: "The order workflow resumes after a restart.",
        },
        {
          word: "message broker",
          vi: "trình môi giới thông điệp",
          definition: [
            "A service that accepts and delivers messages between applications.",
            "Dịch vụ nhận và chuyển thông điệp giữa các ứng dụng.",
          ],
          example: "A message broker buffers work during downtime.",
        },
      ],
      question: [
        "An email was sent just before the worker crashed. What makes replay safer?",
        "Thư vừa gửi thì tiến trình dừng. Cách nào giúp phát lại an toàn hơn?",
      ],
      good: [
        "Use a provider that deduplicates by operation ID",
        "Dùng nhà cung cấp loại trùng theo mã thao tác",
      ],
      bad: [
        "Assume the workflow log covers email delivery",
        "Giả định nhật ký quy trình bao gồm cả gửi thư",
      ],
      reason: [
        "External side effects may succeed before their completion is recorded. Retrying can duplicate them.",
        "Tác động bên ngoài có thể thành công trước khi ghi nhận hoàn tất. Thử lại có thể gây lặp.",
      ],
      setup: [
        "A worker finishes step A and records success. Step B calls a courier, then crashes before logging its result.",
        "Tiến trình ghi nhận xong bước A. Bước B gọi hãng vận chuyển rồi dừng trước khi lưu kết quả.",
      ],
      result: [
        "Replay skips A. Reconcile B by shipment ID before issuing a second dispatch.",
        "Phát lại bỏ qua A. Đối soát B theo mã vận đơn trước khi yêu cầu giao lần nữa.",
      ],
    },
  ],
  "6": [
    {
      title: ["Single-leader replication", "Sao chép một nút chủ"],
      takeaway: [
        "A leader orders writes. Followers replay a statement, storage log or logical change stream. Physical logs can tightly couple software versions.",
        "Nút chủ sắp thứ tự ghi. Nút theo phát lại câu lệnh, nhật ký lưu trữ hoặc thay đổi logic. Nhật ký vật lý có thể ràng buộc phiên bản phần mềm.",
      ],
      ideas: [
        {
          word: "snapshot",
          vi: "ảnh chụp nhất quán",
          definition: [
            "A view of the dataset at a defined point.",
            "Trạng thái dữ liệu tại một mốc xác định.",
          ],
          example: "A new follower starts from a snapshot.",
        },
        {
          word: "failover",
          vi: "chuyển đổi dự phòng",
          definition: [
            "Promoting a replacement after losing the active service.",
            "Chuyển vai trò phục vụ sang nút thay thế khi nút chính gặp sự cố.",
          ],
          example: "We fenced the old leader during failover.",
        },
      ],
      question: [
        "Writes continue while copying a database. Where should replay begin?",
        "Hệ thống tiếp tục ghi trong lúc sao chép. Nên phát lại từ đâu?",
      ],
      good: [
        "The first entry not included in the snapshot",
        "Mục nhật ký đầu tiên chưa có trong ảnh chụp",
      ],
      bad: ["The time the copy finished", "Thời điểm sao chép xong"],
      reason: [
        "Starting too late skips concurrent writes. Retain the log until the follower catches up.",
        "Bắt đầu quá muộn làm sót lượt ghi đồng thời. Giữ nhật ký tới khi nút theo bắt kịp.",
      ],
      setup: [
        "The snapshot includes log entry 500. The leader reaches 540 before transfer finishes.",
        "Ảnh chụp đã chứa mục 500. Nút chủ đạt 540 trước khi truyền xong.",
      ],
      result: [
        "Replay entries 501–540, then follow new writes. If 501 expired, a newer snapshot may be necessary.",
        "Phát lại 501–540 rồi theo các ghi mới. Nếu 501 đã hết hạn có thể cần ảnh chụp mới.",
      ],
    },
    {
      title: ["Lag and read guarantees", "Độ trễ và bảo đảm khi đọc"],
      takeaway: [
        "Synchronous acknowledgments can improve durability at a latency cost. With asynchronous replication a recent write may disappear after promotion.",
        "Chờ xác nhận đồng bộ có thể tăng độ bền nhưng tăng độ trễ. Sao chép bất đồng bộ có thể mất lượt ghi mới khi đổi nút chủ.",
      ],
      ideas: [
        {
          word: "replication lag",
          vi: "độ trễ sao chép",
          definition: [
            "The gap between changes at the source and their application at a copy.",
            "Khoảng cách giữa thay đổi tại nguồn và áp dụng tại bản sao.",
          ],
          example: "The dashboard reports replication lag in seconds.",
        },
        {
          word: "monotonic reads",
          vi: "đọc đơn điệu",
          definition: [
            "A session never observes an older version after a newer one for the same item.",
            "Một phiên không thấy phiên bản cũ hơn sau khi đã thấy bản mới của cùng mục.",
          ],
          example:
            "Pinning a session to one advancing replica can support monotonic reads.",
        },
      ],
      question: [
        "A user edits a profile and immediately refreshes. How can the app provide read-your-writes?",
        "Người dùng sửa hồ sơ rồi tải lại. Cách nào bảo đảm thấy thay đổi vừa ghi?",
      ],
      good: [
        "Wait for the selected replica to reach the write position",
        "Chờ bản sao đạt vị trí vừa ghi",
      ],
      bad: ["Route to a random follower", "Chọn ngẫu nhiên nút theo"],
      reason: [
        "The write position is a verifiable boundary. A fixed sleep cannot bound lag during an outage.",
        "Vị trí ghi là mốc kiểm chứng được. Chờ thời gian cố định không giới hạn được độ trễ khi sự cố.",
      ],
      setup: [
        "Your edit committed at 90. Followers A and B have reached 88 and 92.",
        "Bản sửa đã cam kết tại 90. Hai nút theo A và B đạt 88 và 92.",
      ],
      result: [
        "On the same log B can serve your edit. For A wait, forward the request or read from the leader.",
        "Trên cùng nhật ký, B đã có bản sửa. Với A cần chờ, chuyển yêu cầu hoặc đọc ở nút chủ.",
      ],
    },
    {
      title: ["Multiple writers", "Nhiều nút nhận ghi"],
      takeaway: [
        "Multi-leader regions and local-first clients accept edits independently. Reconciliation needs application semantics when the same field changes offline.",
        "Các vùng nhiều chủ và ứng dụng ưu tiên cục bộ nhận sửa đổi độc lập. Khi cùng trường đổi ngoại tuyến, hòa giải cần hiểu nghiệp vụ.",
      ],
      ideas: [
        {
          word: "conflict resolution",
          vi: "giải quyết xung đột",
          definition: [
            "Choosing or merging incompatible versions.",
            "Chọn hoặc hợp nhất các phiên bản không tương thích.",
          ],
          example:
            "The editor asks for conflict resolution on overlapping edits.",
        },
        {
          word: "concurrent writes",
          vi: "các lượt ghi đồng thời",
          definition: [
            "Updates where neither causally depends on the other.",
            "Các cập nhật không phụ thuộc nhân quả vào nhau.",
          ],
          example: "Two offline devices produced concurrent writes.",
        },
      ],
      question: [
        "Two devices add different products offline. Both must survive sync. Which policy fits?",
        "Hai thiết bị thêm sản phẩm khác nhau khi ngoại tuyến. Cần giữ cả hai khi đồng bộ. Chọn cách nào?",
      ],
      good: ["Merge the two additions", "Hợp nhất hai lần thêm"],
      bad: [
        "Keep the latest wall-clock version",
        "Giữ bản có giờ hệ thống muộn hơn",
      ],
      reason: [
        "Last-write-wins loses one addition. Define separate semantics for removal and quantity changes.",
        "Ghi sau thắng làm mất một lần thêm. Cần quy tắc riêng cho xóa và đổi số lượng.",
      ],
      setup: [
        "A cart starts with tea. One phone removes tea while a laptop adds milk offline.",
        "Giỏ có trà. Điện thoại xóa trà trong khi máy tính ngoại tuyến thêm sữa.",
      ],
      result: [
        "A union of snapshots may resurrect tea. Track operations or element identities to preserve the removal.",
        "Hợp hai ảnh có thể làm trà xuất hiện lại. Theo dõi thao tác hoặc định danh phần tử để giữ lần xóa.",
      ],
    },
    {
      title: ["Leaderless replication", "Sao chép không nút chủ"],
      takeaway: [
        "A client or coordinator contacts several replicas. Compare the latency of waiting for the required responses with a leader’s forwarding and acknowledgment path, especially across regions. Overlapping read and write sets help discover recent versions but do not guarantee linearizability.",
        "Máy khách hoặc bộ điều phối liên hệ nhiều bản sao. Hãy so thời gian chờ đủ phản hồi với thời gian chuyển tiếp và xác nhận qua nút chính, nhất là giữa các vùng. Tập đọc và ghi giao nhau giúp tìm bản mới nhưng chưa bảo đảm tính tuyến tính hóa.",
      ],
      ideas: [
        {
          word: "quorum",
          vi: "tập đủ số phiếu",
          definition: [
            "A set large enough to satisfy an operation’s acknowledgment rule.",
            "Tập nút đủ lớn để thỏa quy tắc xác nhận thao tác.",
          ],
          example: "The write quorum requires three acknowledgments.",
        },
        {
          word: "read repair",
          vi: "sửa bản sao khi đọc",
          definition: [
            "Updating stale replicas found during a read.",
            "Cập nhật bản sao cũ phát hiện trong lúc đọc.",
          ],
          example: "A stale copy triggered read repair.",
        },
      ],
      question: [
        "For five fixed replicas and three write acknowledgments, what minimum read size guarantees overlap?",
        "Có năm bản sao cố định, ghi cần ba xác nhận. Đọc ít nhất mấy bản để chắc chắn giao nhau?",
      ],
      good: ["3", "3"],
      bad: ["2", "2"],
      reason: [
        "R + W must exceed N for arbitrary subsets. Temporary substitute nodes can break that assumption.",
        "R + W phải lớn hơn N với tập con tùy ý. Nút thay thế tạm thời có thể phá vỡ giả định này.",
      ],
      setup: [
        "A write reaches A and B. A read reaches B and C. B holds a version concurrent with C’s.",
        "Ghi tới A và B. Đọc tới B và C. B và C giữ hai phiên bản đồng thời.",
      ],
      result: [
        "Overlap finds the write but does not decide which version wins. Version vectors can expose concurrency.",
        "Giao nhau tìm được lượt ghi nhưng chưa quyết định bản thắng. Vector phiên bản giúp phát hiện đồng thời.",
      ],
    },
  ],
  "7": [
    {
      title: ["Tenant boundaries", "Ranh giới khách thuê"],
      takeaway: [
        "Sharding spreads different records across machines. Replication keeps copies. A tenant boundary can isolate workloads but a large tenant may need several shards.",
        "Phân mảnh chia các bản ghi khác nhau cho nhiều máy. Sao chép giữ nhiều bản. Tách theo khách thuê giúp cô lập tải nhưng khách lớn có thể cần nhiều mảnh.",
      ],
      ideas: [
        {
          word: "shard",
          vi: "phân mảnh dữ liệu",
          definition: [
            "A subset of records managed as a placement unit.",
            "Tập bản ghi được quản lý như một đơn vị phân bổ.",
          ],
          example: "The busiest shard holds one large tenant.",
        },
        {
          word: "multitenancy",
          vi: "kiến trúc đa khách thuê",
          definition: [
            "Serving multiple customer organizations on shared infrastructure.",
            "Phục vụ nhiều tổ chức khách hàng trên hạ tầng chung.",
          ],
          example: "Our multitenancy design includes per-customer quotas.",
        },
      ],
      question: [
        "Most requests touch one small organization. Which key limits cross-node work?",
        "Hầu hết yêu cầu chỉ liên quan một tổ chức nhỏ. Khóa nào giảm thao tác liên nút?",
      ],
      good: ["Tenant ID", "Mã khách thuê"],
      bad: ["A random ID per row", "Mã ngẫu nhiên mỗi dòng"],
      reason: [
        "Colocation makes tenant queries local. Enforce authorization separately from placement.",
        "Đặt cùng nơi giúp truy vấn nội bộ. Vẫn phải kiểm tra quyền độc lập với vị trí dữ liệu.",
      ],
      setup: [
        "A tenant accounts for 65% of writes on a four-node cluster.",
        "Một khách chiếm 65% ghi trên cụm bốn nút.",
      ],
      result: [
        "With one leader for the tenant shard, at least 65% of writes go to that leader. Split that tenant by a second key and measure fan-out.",
        "Nếu mảnh của khách này có một nút chính, ít nhất 65% lần ghi dồn vào nút đó. Chia khách lớn theo khóa phụ và đo số mảnh phải hỏi.",
      ],
    },
    {
      title: ["Range and hash routing", "Phân theo khoảng và băm"],
      takeaway: [
        "Sorted ranges support ordered scans. Hashing spreads distinct keys across buckets but scatters adjacent values.",
        "Khoảng khóa đã sắp xếp hỗ trợ quét tuần tự. Băm phân tán các khóa khác nhau nhưng tách giá trị liền kề.",
      ],
      ideas: [
        {
          word: "range partitioning",
          vi: "phân vùng theo khoảng",
          definition: [
            "Assigning adjacent keys to contiguous intervals.",
            "Gán khóa liền kề vào khoảng liên tục.",
          ],
          example: "Range partitioning helps scan a week of readings.",
        },
        {
          word: "hash function",
          vi: "hàm băm",
          definition: [
            "A deterministic mapping from a key into a numeric space.",
            "Ánh xạ xác định từ khóa vào không gian số.",
          ],
          example: "The router applies a hash function to each device ID.",
        },
      ],
      question: [
        "Every sensor appends a rising timestamp. What spreads writes and preserves per-device scans?",
        "Mọi cảm biến ghi thời gian tăng dần. Cách nào trải ghi và giữ khả năng quét theo thiết bị?",
      ],
      good: [
        "Hash device, sort by time within it",
        "Băm thiết bị rồi sắp thời gian bên trong",
      ],
      bad: [
        "Use global time as the leading key",
        "Dùng thời gian chung làm khóa đầu",
      ],
      reason: [
        "Global time sends all new writes to the last range. A device prefix spreads independent streams.",
        "Thời gian chung dồn ghi vào khoảng cuối. Tiền tố thiết bị phân tán các luồng độc lập.",
      ],
      setup: [
        "Three ranges hold days 1–10, 11–20 and 21–30. Query days 8–12.",
        "Ba khoảng chứa ngày 1–10, 11–20 và 21–30. Truy vấn ngày 8–12.",
      ],
      result: [
        "Two ranges suffice. Hashing individual dates may touch every node.",
        "Chỉ cần hai khoảng. Băm từng ngày có thể phải hỏi mọi nút.",
      ],
    },
    {
      title: ["Skew and rebalancing", "Tải lệch và cân bằng lại"],
      takeaway: [
        "Move bounded partitions between owners as capacity changes. Automatic moves need throttling to avoid overwhelming an already busy cluster.",
        "Di chuyển phân vùng có giới hạn giữa các nút khi sức chứa đổi. Cần điều tiết di chuyển tự động để tránh làm quá tải cụm đang bận.",
      ],
      ideas: [
        {
          word: "hot spot",
          vi: "điểm nóng",
          definition: [
            "A small part of the key space receiving disproportionate traffic.",
            "Phần nhỏ không gian khóa nhận tải vượt trội.",
          ],
          example: "A viral post created a hot spot.",
        },
        {
          word: "rebalancing",
          vi: "cân bằng lại",
          definition: [
            "Redistributing partitions to adjust resource use.",
            "Phân phối lại các vùng để điều chỉnh sử dụng tài nguyên.",
          ],
          example: "We limited bandwidth during rebalancing.",
        },
      ],
      question: [
        "One counter dominates writes even after hashing. Which design spreads increments?",
        "Một bộ đếm chiếm phần lớn lượt ghi dù đã băm. Thiết kế nào phân tán lượt tăng?",
      ],
      good: [
        "Use several subcounters and sum them",
        "Dùng nhiều bộ đếm con rồi cộng",
      ],
      bad: ["Hash the same key again", "Băm lại cùng khóa"],
      reason: [
        "A deterministic hash sends identical keys together. Splitting a counter makes reads more expensive.",
        "Băm xác định luôn gom khóa giống nhau. Chia bộ đếm làm tăng chi phí đọc.",
      ],
      setup: [
        "Twelve equal buckets are balanced on three nodes. A fourth joins.",
        "Mười hai vùng đều nhau nằm trên ba máy. Thêm máy thứ tư.",
      ],
      result: [
        "Move one bucket from each old node. Three buckets move, while nine keep their owner.",
        "Chuyển một vùng từ mỗi máy cũ. Ba vùng đổi chủ, chín vùng giữ nguyên.",
      ],
    },
    {
      title: ["Secondary indexes and routing", "Chỉ mục phụ và định tuyến"],
      takeaway: [
        "A router maps keys to current owners. Local secondary indexes keep updates nearby. A global index partitions by the indexed value instead.",
        "Bộ định tuyến ánh xạ khóa tới nút hiện giữ. Chỉ mục phụ cục bộ giữ cập nhật gần dữ liệu. Chỉ mục toàn cục chia theo giá trị được lập chỉ mục.",
      ],
      ideas: [
        {
          word: "scatter-gather",
          vi: "phân tán rồi gom",
          definition: [
            "Sending a query to multiple partitions and combining responses.",
            "Gửi truy vấn đến nhiều phân vùng rồi ghép phản hồi.",
          ],
          example: "Local indexes require scatter-gather for a global lookup.",
        },
        {
          word: "global index",
          vi: "chỉ mục toàn cục",
          definition: [
            "An index organized independently of the base table’s shard key.",
            "Chỉ mục tổ chức độc lập với khóa phân mảnh bảng gốc.",
          ],
          example: "The global index maps email to account ID.",
        },
      ],
      question: [
        "Users are sharded by ID but login uses email. How can you avoid broadcasting each lookup?",
        "Tài khoản chia theo mã nhưng đăng nhập bằng email. Làm sao tránh hỏi mọi mảnh?",
      ],
      good: [
        "Partition an email index by email",
        "Chia chỉ mục email theo email",
      ],
      bad: [
        "Add a local email index on every ID shard",
        "Thêm chỉ mục email cục bộ trên từng mảnh mã",
      ],
      reason: [
        "A global lookup can target one partition. Email changes now require coordination or lag handling.",
        "Tra cứu toàn cục có thể nhắm một vùng. Đổi email cần phối hợp hoặc xử lý độ trễ.",
      ],
      setup: [
        "A local email index exists on each of 16 account shards. The request knows only email.",
        "Mỗi mảnh trong 16 mảnh có chỉ mục email riêng. Yêu cầu chỉ biết email.",
      ],
      result: [
        "A complete lookup may contact all 16. A global directory can map the email to an account shard first.",
        "Tra đầy đủ có thể hỏi cả 16. Danh mục toàn cục có thể định vị mảnh trước.",
      ],
    },
  ],
  "8": [
    {
      title: ["ACID and atomicity", "ACID và tính nguyên tử"],
      takeaway: [
        "Transactions group operations into a unit. Atomicity handles aborts, isolation limits interference, durability preserves commits and application rules define valid states.",
        "Giao dịch gom thao tác thành đơn vị. Nguyên tử xử lý hủy, cô lập hạn chế can thiệp, độ bền giữ kết quả và nghiệp vụ xác định trạng thái hợp lệ.",
      ],
      ideas: [
        {
          word: "atomicity",
          vi: "tính nguyên tử",
          definition: [
            "All changes commit together or none take effect.",
            "Mọi thay đổi cùng cam kết hoặc không thay đổi nào có hiệu lực.",
          ],
          example: "A bank transfer needs atomicity across accounts.",
        },
        {
          word: "durability",
          vi: "độ bền",
          definition: [
            "Committed data survives the failures covered by the system contract.",
            "Dữ liệu đã cam kết tồn tại qua các lỗi thuộc phạm vi cam kết.",
          ],
          example: "We tested durability by restarting after commit.",
        },
      ],
      question: [
        "A debit succeeds but the credit fails. Which boundary prevents a half transfer?",
        "Trừ tiền thành công nhưng cộng tiền lỗi. Ranh giới nào ngăn chuyển tiền dở dang?",
      ],
      good: [
        "One transaction covering both writes",
        "Một giao dịch bao cả hai ghi",
      ],
      bad: [
        "Atomic writes to each row separately",
        "Ghi nguyên tử riêng từng dòng",
      ],
      reason: [
        "Single-row guarantees cannot enforce a cross-account invariant alone.",
        "Bảo đảm từng dòng chưa đủ giữ bất biến liên tài khoản.",
      ],
      setup: [
        "A and B hold 80 and 20. A transfer of 30 stops after the debit.",
        "A và B có 80 và 20. Chuyển 30 dừng sau bước trừ.",
      ],
      result: [
        "Aborting restores 80 and 20. Committing just the debit leaves 50 and 20. Only a complete transfer yields 50 and 50.",
        "Hủy giao dịch khôi phục 80 và 20. Chỉ cam kết bước trừ sẽ còn 50 và 20. Phải hoàn tất cả hai bước mới được 50 và 50.",
      ],
    },
    {
      title: ["Weak isolation", "Mức cô lập yếu"],
      takeaway: [
        "Read committed excludes dirty reads. Snapshot isolation gives a stable view but concurrent decisions can still violate a rule spanning rows.",
        "Read committed ngăn đọc dữ liệu chưa cam kết. Cô lập ảnh chụp cho góc nhìn ổn định nhưng quyết định đồng thời vẫn có thể vi phạm quy tắc nhiều dòng.",
      ],
      ideas: [
        {
          word: "lost update",
          vi: "mất cập nhật",
          definition: [
            "One write overwrites another based on a stale read.",
            "Một lượt ghi dựa trên bản đọc cũ đè cập nhật khác.",
          ],
          example: "An atomic increment prevents a lost update.",
        },
        {
          word: "write skew",
          vi: "ghi lệch",
          definition: [
            "Transactions read overlapping facts and change different rows, jointly violating an invariant.",
            "Giao dịch đọc dữ kiện chung rồi đổi dòng khác nhau, cùng làm sai bất biến.",
          ],
          example:
            "Two on-call doctors leaving together illustrate write skew.",
        },
      ],
      question: [
        "Two doctors each see the other on duty and both leave. What must be protected?",
        "Hai bác sĩ đều thấy người kia đang trực rồi cùng rời đi. Cần bảo vệ gì?",
      ],
      good: ["The entire staffing predicate", "Điều kiện đủ người trực"],
      bad: ["Only each doctor’s own row", "Chỉ dòng của từng bác sĩ"],
      reason: [
        "Protect the set, including relevant insertions or phantoms, or use serializable transactions with retry.",
        "Bảo vệ cả tập, kể cả dòng mới thỏa điều kiện, hoặc dùng giao dịch khả tuần tự có thử lại.",
      ],
      setup: [
        "Two requests read stock 5 and each writes 4 after selling one item.",
        "Hai yêu cầu đọc tồn kho 5 rồi mỗi bên ghi 4 sau khi bán một món.",
      ],
      result: [
        "Both write 4, so one sale is missing from the count. The correct stock is 3. Use a guarded decrement or compare versions and retry.",
        "Cả hai ghi 4 nên tồn kho chỉ phản ánh một lần bán. Kết quả đúng là 3. Dùng phép giảm có điều kiện hoặc so phiên bản và thử lại.",
      ],
    },
    {
      title: ["Serializability", "Tính khả tuần tự"],
      takeaway: [
        "A serializable execution is equivalent to some serial order. Actual serial execution avoids interleaving but long transactions delay the queue.",
        "Thực thi khả tuần tự tương đương một thứ tự tuần tự. Chạy tuần tự thật tránh xen kẽ nhưng giao dịch dài làm chậm hàng đợi.",
      ],
      ideas: [
        {
          word: "two-phase locking",
          vi: "khóa hai pha",
          definition: [
            "A protocol with a lock acquisition phase followed by a release phase.",
            "Giao thức có pha lấy khóa rồi pha nhả khóa.",
          ],
          example: "Two-phase locking can lead to deadlocks.",
        },
        {
          word: "serializable snapshot isolation",
          vi: "cô lập ảnh chụp khả tuần tự",
          definition: [
            "Optimistic isolation that detects dangerous dependency patterns and aborts transactions.",
            "Cô lập lạc quan phát hiện mẫu phụ thuộc nguy hiểm và hủy giao dịch.",
          ],
          example: "Serializable snapshot isolation may require a retry.",
        },
      ],
      question: [
        "The database reports a serialization failure. What should be retried?",
        "Cơ sở dữ liệu báo lỗi tuần tự hóa. Cần thử lại phần nào?",
      ],
      good: [
        "The complete transaction with fresh reads",
        "Cả giao dịch với dữ liệu đọc mới",
      ],
      bad: [
        "Only the last write using old values",
        "Chỉ ghi lại giá trị cũ ở bước cuối",
      ],
      reason: [
        "The decision may depend on invalidated reads. Guard external side effects against duplication.",
        "Quyết định có thể dựa trên dữ liệu đã lỗi thời. Ngăn lặp tác động bên ngoài.",
      ],
      setup: [
        "T1 locks A then asks for B. T2 holds B and waits for A.",
        "T1 khóa A rồi yêu cầu B. T2 giữ B và đợi A.",
      ],
      result: [
        "This is a deadlock. Abort one transaction and impose a common lock order to reduce recurrence.",
        "Đây là bế tắc. Hủy một giao dịch và dùng cùng thứ tự khóa để giảm tái diễn.",
      ],
    },
    {
      title: ["Distributed commit", "Cam kết phân tán"],
      takeaway: [
        "Two-phase commit coordinates one outcome across participants. A prepared participant may block while the coordinator’s decision is unavailable.",
        "Cam kết hai pha điều phối một kết quả cho các bên. Bên đã chuẩn bị có thể bị chặn khi chưa lấy được quyết định.",
      ],
      ideas: [
        {
          word: "coordinator",
          vi: "bộ điều phối",
          definition: [
            "The component collecting votes and recording the final transaction decision.",
            "Thành phần thu phiếu và ghi quyết định giao dịch cuối.",
          ],
          example: "The coordinator persists the commit decision.",
        },
        {
          word: "outbox",
          vi: "hộp thư đi",
          definition: [
            "A table storing messages in the same transaction as a business update.",
            "Bảng lưu thông điệp trong cùng giao dịch với cập nhật nghiệp vụ.",
          ],
          example: "A relay forwards each outbox record.",
        },
      ],
      question: [
        "A broker cannot join the database transaction. How do you preserve the intent to publish?",
        "Môi giới không tham gia giao dịch cơ sở dữ liệu. Làm sao giữ ý định phát tin?",
      ],
      good: [
        "Write an outbox row with the order",
        "Ghi dòng outbox cùng đơn hàng",
      ],
      bad: [
        "Send only after commit without a record",
        "Chỉ gửi sau cam kết mà không ghi nhận",
      ],
      reason: [
        "A relay can retry after crashes. A consumer must handle duplicates before claiming exactly-once effects.",
        "Bộ chuyển tiếp có thể thử lại sau sự cố. Bên nhận cần xử lý trùng để hiệu ứng chỉ xảy ra một lần.",
      ],
      setup: [
        "Both participants vote yes. The coordinator disappears before one receives the decision.",
        "Hai bên đồng ý. Bộ điều phối biến mất trước khi một bên nhận quyết định.",
      ],
      result: [
        "A prepared participant cannot safely infer abort from silence. Recover the durable decision or wait.",
        "Bên đã chuẩn bị không thể tự suy ra hủy vì im lặng. Khôi phục quyết định đã lưu hoặc chờ.",
      ],
    },
  ],
  "9": [
    {
      title: ["Partial failures and networks", "Lỗi cục bộ và mạng"],
      takeaway: [
        "TCP orders bytes within a connection. If a response disappears, the sender cannot infer whether the remote application committed the request.",
        "TCP giữ thứ tự byte trong kết nối. Khi mất phản hồi, bên gửi không thể biết ứng dụng từ xa đã cam kết yêu cầu chưa.",
      ],
      ideas: [
        {
          word: "timeout",
          vi: "thời hạn chờ",
          definition: [
            "A local deadline for waiting on another component.",
            "Giới hạn thời gian cục bộ khi chờ thành phần khác.",
          ],
          example: "A timeout triggered a status check.",
        },
        {
          word: "network partition",
          vi: "chia cắt mạng",
          definition: [
            "A disruption preventing communication between groups of nodes.",
            "Gián đoạn khiến các nhóm nút không liên lạc được.",
          ],
          example: "A network partition isolated one region.",
        },
      ],
      question: [
        "A payment request times out. What is known about the charge?",
        "Yêu cầu thanh toán hết hạn. Biết gì về khoản thu?",
      ],
      good: ["The outcome is unknown", "Kết quả chưa xác định"],
      bad: ["It definitely failed", "Chắc chắn thất bại"],
      reason: [
        "Queueing and network delays vary. Check by operation ID before retrying a non-idempotent action.",
        "Độ trễ mạng và hàng đợi thay đổi. Tra cứu mã thao tác trước khi thử lại hành động có thể gây tác động lặp.",
      ],
      setup: [
        "A request waits 180 ms in a queue and needs 40 ms of processing. The client waits 200 ms.",
        "Yêu cầu xếp hàng 180 ms, xử lý 40 ms. Khách chờ 200 ms.",
      ],
      result: [
        "The timeout fires 20 ms before completion even with a healthy server. Aggressive retries can lengthen the queue.",
        "Hết hạn trước 20 ms dù máy chủ khỏe. Thử lại dồn dập có thể kéo dài hàng đợi.",
      ],
    },
    {
      title: ["Unreliable clocks", "Đồng hồ không đáng tin cậy"],
      takeaway: [
        "Time-of-day clocks estimate calendar time. Synchronization can move them backward. Monotonic readings are useful for elapsed time on one host.",
        "Đồng hồ lịch ước tính thời gian thực và có thể bị chỉnh lùi. Đồng hồ đơn điệu giúp đo thời lượng trên cùng máy.",
      ],
      ideas: [
        {
          word: "clock skew",
          vi: "độ lệch đồng hồ",
          definition: [
            "The difference between clock readings at the same instant.",
            "Chênh lệch số chỉ đồng hồ tại cùng thời điểm.",
          ],
          example: "Clock skew reversed the apparent order.",
        },
        {
          word: "monotonic clock",
          vi: "đồng hồ đơn điệu",
          definition: [
            "A local time source that does not move backward.",
            "Nguồn thời gian cục bộ không chạy lùi.",
          ],
          example: "A monotonic clock measures the request duration.",
        },
      ],
      question: [
        "Measure an RPC duration while NTP corrects the clock. What should you subtract?",
        "Đo thời lượng RPC khi NTP chỉnh giờ. Nên lấy hiệu nào?",
      ],
      good: ["Two local monotonic readings", "Hai mốc đơn điệu ở máy gọi"],
      bad: [
        "Server and client calendar timestamps",
        "Mốc giờ lịch của máy chủ và khách",
      ],
      reason: [
        "Different hosts have different offsets. A local elapsed interval includes the round trip.",
        "Các máy có độ lệch khác nhau. Khoảng thời gian cục bộ bao gồm cả lượt đi và về.",
      ],
      setup: [
        "The wall clock steps back 400 ms during an operation lasting 250 ms.",
        "Đồng hồ lịch lùi 400 ms trong thao tác dài 250 ms.",
      ],
      result: [
        "Subtracting wall times gives −150 ms. A local monotonic interval avoids this step.",
        "Hiệu giờ lịch là −150 ms. Khoảng đơn điệu cục bộ tránh bước nhảy này.",
      ],
    },
    {
      title: ["Pauses, locks and leases", "Tạm dừng, khóa và quyền thuê"],
      takeaway: [
        "A paused process may resume after its lease expires. A majority can elect another owner while the old one still believes it is authorized.",
        "Tiến trình có thể chạy lại khi quyền thuê đã hết. Đa số có thể chọn chủ mới trong khi chủ cũ vẫn tưởng mình còn quyền.",
      ],
      ideas: [
        {
          word: "lease",
          vi: "quyền thuê có thời hạn",
          definition: [
            "An exclusive permission with an expiration condition.",
            "Quyền độc quyền có điều kiện hết hạn.",
          ],
          example: "The worker lost its lease during a pause.",
        },
        {
          word: "fencing token",
          vi: "mã thứ tự chặn chủ cũ",
          definition: [
            "A strictly increasing generation checked by the protected resource.",
            "Số thế hệ tăng nghiêm ngặt do tài nguyên được bảo vệ kiểm tra.",
          ],
          example: "The storage service rejected a stale fencing token.",
        },
      ],
      question: [
        "Storage accepted token 42. A delayed write presents 41. What should storage do?",
        "Kho đã nhận mã 42. Một lượt ghi đến muộn mang mã 41. Xử lý thế nào?",
      ],
      good: ["Reject 41", "Từ chối 41"],
      bad: ["Trust the sender’s local clock", "Tin đồng hồ bên gửi"],
      reason: [
        "The resource must enforce the generation check. The sender can pause even after checking a lease.",
        "Tài nguyên phải kiểm tra thế hệ. Bên gửi có thể bị dừng ngay sau khi kiểm tra quyền thuê.",
      ],
      setup: [
        "A lease lasts 10 s. A worker pauses for 14 s after checking it.",
        "Quyền thuê kéo dài 10 giây. Tiến trình dừng 14 giây sau khi kiểm tra.",
      ],
      result: [
        "Another owner may already be writing. An ownership check before the pause cannot protect the resource.",
        "Chủ khác có thể đang ghi. Kiểm tra trước lúc dừng không bảo vệ được tài nguyên.",
      ],
    },
    {
      title: ["System models and testing", "Mô hình hệ thống và kiểm thử"],
      takeaway: [
        "A proof depends on its fault and timing assumptions. Separate safety, which rules out bad outcomes, from liveness, which requires progress under stated conditions.",
        "Chứng minh phụ thuộc giả định về lỗi và thời gian. Tách an toàn loại trừ kết quả sai khỏi khả năng tiến triển trong điều kiện xác định.",
      ],
      ideas: [
        {
          word: "Byzantine fault",
          vi: "lỗi Byzantine",
          definition: [
            "Arbitrary behavior such as sending different claims to different peers.",
            "Hành vi tùy ý như gửi thông tin mâu thuẫn tới các nút.",
          ],
          example: "A Byzantine fault can violate crash-only assumptions.",
        },
        {
          word: "model checking",
          vi: "kiểm chứng mô hình",
          definition: [
            "Exploring reachable states to find violations of a property.",
            "Khám phá trạng thái có thể đạt tới để tìm vi phạm thuộc tính.",
          ],
          example: "Model checking found a counterexample.",
        },
      ],
      question: [
        "A bounded model passes. How should the team check the implementation?",
        "Mô hình hữu hạn đã qua kiểm tra. Nên kiểm tra mã thực thi thế nào?",
      ],
      good: [
        "Inject pauses and reorder messages in randomized tests",
        "Chèn tạm dừng và đảo thứ tự tin trong thử nghiệm ngẫu nhiên",
      ],
      bad: [
        "Assume production follows the model exactly",
        "Giả định hệ thật giống hệt mô hình",
      ],
      reason: [
        "Test invariants after each step and save random seeds to replay failures. A bounded search covers only its modeled states.",
        "Kiểm tra bất biến sau từng bước và lưu hạt giống để tái hiện lỗi. Tìm kiếm hữu hạn chỉ bao phủ trạng thái đã mô hình hóa.",
      ],
      setup: [
        "A test drops every message forever. No decision is reached.",
        "Thử nghiệm bỏ mọi tin nhắn vô thời hạn. Không có quyết định nào.",
      ],
      result: [
        "Check whether eventual delivery is a liveness assumption. Agreement can still hold when nobody decides.",
        "Kiểm tra giả định cuối cùng tin sẽ đến. Tính nhất trí vẫn có thể giữ khi chưa ai quyết định.",
      ],
    },
  ],
  "10": [
    {
      title: ["Linearizability", "Tính tuyến tính hóa"],
      takeaway: [
        "Each operation appears to take effect at one point between invocation and response. A read starting after a completed write must respect it.",
        "Mỗi thao tác có hiệu lực tại một thời điểm giữa gọi và trả lời. Lần đọc bắt đầu sau khi ghi hoàn tất phải tôn trọng lần ghi đó.",
      ],
      ideas: [
        {
          word: "linearizability",
          vi: "tính tuyến tính hóa",
          definition: [
            "Single-copy behavior respecting real-time precedence.",
            "Hành vi như một bản sao duy nhất tôn trọng thứ tự thời gian thực.",
          ],
          example: "The lock service requires linearizability.",
        },
        {
          word: "stale read",
          vi: "đọc dữ liệu cũ",
          definition: [
            "A read that misses a more recent completed write.",
            "Lượt đọc bỏ sót thay đổi đã hoàn tất gần hơn.",
          ],
          example: "A stale read returned the old owner.",
        },
      ],
      question: [
        "Only one side of a partition can reach the write quorum. How can the other side preserve linearizable reads without fresh evidence?",
        "Chỉ một phía kết nối được tập đủ ghi. Phía còn lại làm sao bảo đảm đọc tuyến tính hóa khi chưa xác nhận được dữ liệu mới nhất?",
      ],
      good: [
        "Block or reject uncertain reads",
        "Chờ hoặc từ chối đọc khi chưa chắc",
      ],
      bad: ["Always return the local value", "Luôn trả dữ liệu cục bộ"],
      reason: [
        "A newer write may already have completed elsewhere. Strong guarantees can cost availability during partitions.",
        "Lượt ghi mới có thể đã hoàn tất ở nơi khác. Bảo đảm mạnh có thể làm giảm khả dụng khi mạng chia cắt.",
      ],
      setup: [
        "A write returns at noon. A read begins one second later and returns the prior value with no other writes.",
        "Ghi trả kết quả lúc trưa. Đọc bắt đầu một giây sau và trả giá trị cũ, không có ghi khác.",
      ],
      result: [
        "This violates linearizability. If the operations overlapped, the old value could have been valid.",
        "Điều này vi phạm tính tuyến tính hóa. Nếu hai thao tác chồng thời gian thì giá trị cũ có thể hợp lệ.",
      ],
    },
    {
      title: ["IDs and logical clocks", "Mã định danh và đồng hồ logic"],
      takeaway: [
        "Unique identifiers need not reflect time. Lamport counters advance on local events and incorporate received counters to preserve causal precedence.",
        "Mã duy nhất không nhất thiết phản ánh thời gian. Bộ đếm Lamport tăng theo sự kiện cục bộ và kết hợp bộ đếm nhận được để giữ thứ tự nhân quả.",
      ],
      ideas: [
        {
          word: "logical clock",
          vi: "đồng hồ logic",
          definition: [
            "A counter tracking event order without measuring seconds.",
            "Bộ đếm theo dõi thứ tự sự kiện mà không đo giây.",
          ],
          example: "A logical clock advances on message receipt.",
        },
        {
          word: "causality",
          vi: "quan hệ nhân quả",
          definition: [
            "The dependency of one event on earlier information.",
            "Sự phụ thuộc của sự kiện vào thông tin trước đó.",
          ],
          example:
            "Message delivery establishes causality between send and receive.",
        },
      ],
      question: [
        "A receiver at 5 receives timestamp 9. Which timestamp follows the Lamport receive rule?",
        "Nút đang ở 5 nhận tin có dấu 9. Mốc mới theo Lamport là bao nhiêu?",
      ],
      good: ["10", "10"],
      bad: ["6", "6"],
      reason: [
        "Take max(local, received) + 1. A larger number alone cannot prove causation or give a linearizable ID generator.",
        "Lấy max(cục bộ, nhận) + 1. Số lớn hơn chưa chứng minh nhân quả hay tạo bộ cấp mã tuyến tính hóa.",
      ],
      setup: [
        "Two independent nodes both create logical time 12.",
        "Hai nút độc lập cùng tạo thời gian logic 12.",
      ],
      result: [
        "Order pairs (12,A) and (12,B) by node ID to break ties. This does not create a causal dependency.",
        "Sắp cặp (12,A) và (12,B) theo mã nút để phá hòa. Việc này không tạo quan hệ nhân quả.",
      ],
    },
    {
      title: ["Consensus in practice", "Đồng thuận thực tế"],
      takeaway: [
        "Consensus lets participants choose one proposed value. Raft replicates a sequence of decisions and uses terms and voting restrictions to protect committed entries.",
        "Đồng thuận giúp các bên chọn một giá trị đề xuất. Raft nhân bản chuỗi quyết định, dùng nhiệm kỳ và giới hạn bỏ phiếu để bảo vệ mục đã cam kết.",
      ],
      ideas: [
        {
          word: "consensus",
          vi: "đồng thuận",
          definition: [
            "Agreement on a valid decision despite specified failures.",
            "Thống nhất một quyết định hợp lệ khi có lỗi trong phạm vi giả định.",
          ],
          example: "The cluster uses consensus to commit log entries.",
        },
        {
          word: "election term",
          vi: "nhiệm kỳ bầu chọn",
          definition: [
            "A numbered epoch distinguishing leadership attempts.",
            "Giai đoạn đánh số phân biệt các lần tranh quyền lãnh đạo.",
          ],
          example: "A new election term began after the timeout.",
        },
      ],
      question: [
        "Five voting replicas split into groups of three and two. Which can form a majority?",
        "Năm nút bỏ phiếu tách thành nhóm ba và hai. Nhóm nào có thể lập đa số?",
      ],
      good: ["The group of three", "Nhóm ba"],
      bad: ["Both groups", "Cả hai nhóm"],
      reason: [
        "Majorities intersect. Progress still depends on log eligibility, communication and a stable leader.",
        "Các đa số giao nhau. Tiến triển còn cần nhật ký đủ điều kiện, liên lạc và nút chủ ổn định.",
      ],
      setup: [
        "A five-voter cluster loses two voters, then a third.",
        "Cụm năm nút mất hai nút rồi mất nút thứ ba.",
      ],
      result: [
        "Three can still form a majority. Two cannot commit new decisions under the original membership.",
        "Ba vẫn lập được đa số. Hai không thể cam kết quyết định mới với thành viên ban đầu.",
      ],
    },
    {
      title: ["Coordination services", "Dịch vụ điều phối"],
      takeaway: [
        "A coordination service can order configuration changes, membership and ownership. Keep bulk data elsewhere to limit contention.",
        "Dịch vụ điều phối sắp thứ tự thay đổi cấu hình, thành viên và quyền sở hữu. Lưu dữ liệu lớn riêng để hạn chế tranh chấp.",
      ],
      ideas: [
        {
          word: "compare-and-set",
          vi: "so sánh và ghi có điều kiện",
          definition: [
            "Write only when the observed value or version still matches.",
            "Chỉ ghi khi giá trị hoặc phiên bản còn khớp.",
          ],
          example: "A compare-and-set rejects a conflicting update.",
        },
        {
          word: "watch",
          vi: "cơ chế theo dõi thay đổi",
          definition: [
            "A subscription that notifies a client about a change.",
            "Đăng ký báo cho máy khách khi có thay đổi.",
          ],
          example: "A watch signaled a new configuration.",
        },
      ],
      question: [
        "Two administrators edit version 8. How can the second avoid overwriting the first silently?",
        "Hai quản trị viên cùng sửa phiên bản 8. Làm sao tránh ghi đè âm thầm?",
      ],
      good: [
        "Require version 8 on update",
        "Yêu cầu phiên bản vẫn là 8 khi ghi",
      ],
      bad: [
        "Check the version only in the UI",
        "Chỉ kiểm tra phiên bản ở giao diện",
      ],
      reason: [
        "The service must compare and update atomically. On conflict, refetch state before applying edits.",
        "Dịch vụ phải so sánh và ghi nguyên tử. Khi xung đột hãy đọc lại trước khi sửa.",
      ],
      setup: [
        "A watch fires at version 10. The next read returns version 13.",
        "Thông báo phát tại phiên bản 10. Lần đọc kế tiếp trả bản 13.",
      ],
      result: [
        "Treat the notification as a reason to refresh. If every transition matters use a replayable history.",
        "Coi thông báo là lý do đọc lại. Nếu cần từng chuyển đổi hãy dùng lịch sử phát lại được.",
      ],
    },
  ],
  "11": [
    {
      title: ["Unix pipelines", "Đường ống Unix"],
      takeaway: [
        "Simple tools compose through standard streams. Sorting brings equal keys together. Hash aggregation instead keeps state for distinct keys.",
        "Công cụ đơn giản kết hợp qua luồng chuẩn. Sắp xếp gom khóa trùng lại gần nhau. Tổng hợp bằng băm giữ trạng thái theo từng khóa khác nhau.",
      ],
      ideas: [
        {
          word: "pipeline",
          vi: "chuỗi xử lý",
          definition: [
            "Stages linked by output and input streams.",
            "Các bước nối đầu ra với đầu vào.",
          ],
          example: "The pipeline extracts URLs before counting them.",
        },
        {
          word: "external sort",
          vi: "sắp xếp ngoài",
          definition: [
            "Sorting runs on disk and merging them when input exceeds memory.",
            "Sắp xếp từng đợt trên đĩa rồi trộn khi dữ liệu vượt bộ nhớ.",
          ],
          example: "An external sort handles a large log file.",
        },
      ],
      question: [
        "The input is A, B, A. How can uniq -c count both As together?",
        "Đầu vào là A, B, A. Làm sao để uniq -c đếm chung hai A?",
      ],
      good: ["Sort first", "Sắp xếp trước"],
      bad: ["Run uniq directly", "Chạy uniq ngay"],
      reason: [
        "uniq combines adjacent runs. A frequency map avoids sorting if distinct keys fit in RAM.",
        "uniq gộp nhóm liền kề. Bảng tần suất tránh sắp xếp nếu đủ RAM cho các khóa khác nhau.",
      ],
      setup: [
        "Three requests hit /a, /b and /a in that order.",
        "Ba yêu cầu tới /a, /b và /a theo thứ tự.",
      ],
      result: [
        "After sorting, uniq -c returns 2 for /a and 1 for /b. A hash map needs two counters.",
        "Sau sắp xếp, uniq -c trả 2 cho /a và 1 cho /b. Bảng băm cần hai bộ đếm.",
      ],
    },
    {
      title: ["Storage and orchestration", "Lưu trữ và điều phối"],
      takeaway: [
        "Distributed filesystems may place tasks near blocks. Object stores decouple compute and storage. An orchestrator tracks dependencies and retries failed work.",
        "Hệ tệp phân tán có thể đặt tác vụ gần khối. Kho đối tượng tách tính toán và lưu trữ. Bộ điều phối theo dõi phụ thuộc và thử lại việc lỗi.",
      ],
      ideas: [
        {
          word: "job scheduler",
          vi: "bộ lập lịch công việc",
          definition: [
            "A service assigning runnable tasks to workers.",
            "Dịch vụ giao tác vụ đủ điều kiện cho máy xử lý.",
          ],
          example: "The job scheduler retries failed tasks.",
        },
        {
          word: "manifest",
          vi: "bản kê tệp",
          definition: [
            "A list identifying the files of a dataset version.",
            "Danh sách tệp thuộc một phiên bản dữ liệu.",
          ],
          example: "Readers open the manifest after publication.",
        },
      ],
      question: [
        "A task dies halfway through writing a dataset. How do readers avoid mixed versions?",
        "Tác vụ dừng giữa lúc ghi tập dữ liệu. Làm sao tránh đọc lẫn phiên bản?",
      ],
      good: [
        "Publish a validated manifest atomically",
        "Công bố bản kê đã kiểm tra bằng thao tác nguyên tử",
      ],
      bad: [
        "Overwrite visible files one at a time",
        "Ghi đè từng tệp đang phục vụ",
      ],
      reason: [
        "Write immutable outputs first and switch the reference only after validation. Discard failed attempts separately.",
        "Ghi đầu ra bất biến trước rồi đổi tham chiếu sau kiểm tra. Dọn các lần thất bại riêng.",
      ],
      setup: [
        "Nine of ten output partitions finish. A retry starts on the last one.",
        "Chín trong mười phân vùng đầu ra hoàn tất. Phân vùng cuối được chạy lại.",
      ],
      result: [
        "Keep the previous version visible until all ten validated files can be referenced together.",
        "Giữ phiên bản trước cho đến khi cả mười tệp đã kiểm tra có thể được tham chiếu cùng nhau.",
      ],
    },
    {
      title: ["MapReduce and dataflow", "MapReduce và luồng dữ liệu"],
      takeaway: [
        "Map emits keyed records and reduce combines each group. Dataflow engines can pipeline adjacent operations. SQL and DataFrames let a planner choose physical strategies.",
        "Map phát bản ghi có khóa còn reduce gộp từng nhóm. Bộ máy luồng dữ liệu có thể nối các bước liền kề. SQL và DataFrame cho phép bộ lập kế hoạch chọn cách thực thi.",
      ],
      ideas: [
        {
          word: "shuffle",
          vi: "phân phối lại theo khóa",
          definition: [
            "Moving records so matching keys reach the same worker.",
            "Di chuyển bản ghi để khóa khớp đến cùng máy xử lý.",
          ],
          example: "The shuffle moves sales by customer ID.",
        },
        {
          word: "broadcast join",
          vi: "phép nối phát rộng",
          definition: [
            "Copying a small input to workers processing a larger input.",
            "Chép đầu vào nhỏ tới các máy xử lý đầu vào lớn.",
          ],
          example: "A broadcast join distributes the currency table.",
        },
      ],
      question: [
        "Join a tiny currency table to terabytes of payments. Which avoids moving all payments?",
        "Nối bảng tiền tệ nhỏ với hàng TB thanh toán. Cách nào tránh chuyển mọi khoản thanh toán?",
      ],
      good: [
        "Replicate the currency table to workers",
        "Chép bảng tiền tệ đến từng máy",
      ],
      bad: [
        "Repartition both inputs unconditionally",
        "Luôn phân phối lại cả hai bảng",
      ],
      reason: [
        "Broadcast works if the smaller input fits each worker. For large inputs consider partitioned joins and skew.",
        "Phát rộng hiệu quả nếu bảng nhỏ vừa từng máy. Với bảng lớn cần xét nối phân vùng và tải lệch.",
      ],
      setup: [
        "A 5 MB table is broadcast to 40 workers alongside a 1 TB input.",
        "Bảng 5 MB được phát tới 40 máy cạnh đầu vào 1 TB.",
      ],
      result: [
        "Workers receive about 200 MB in aggregate before overhead, avoiding a shuffle of the larger side.",
        "Các máy nhận tổng khoảng 200 MB chưa tính chi phí phụ, tránh chuyển phía lớn.",
      ],
    },
    {
      title: ["Reproducible batch outputs", "Đầu ra lô có thể tái lập"],
      takeaway: [
        "ETL, analytics, training and search indexing can share versioned inputs. Record code versions, parameters and source snapshots for reproducibility.",
        "ETL, phân tích, huấn luyện và lập chỉ mục có thể dùng đầu vào đánh phiên bản. Ghi phiên bản mã, tham số và ảnh chụp nguồn để tái lập.",
      ],
      ideas: [
        {
          word: "backfill",
          vi: "tính bù lịch sử",
          definition: [
            "Reprocessing past intervals to fill or correct results.",
            "Xử lý lại khoảng quá khứ để bổ sung hoặc sửa kết quả.",
          ],
          example: "A backfill repaired last month’s reports.",
        },
        {
          word: "lineage",
          vi: "nguồn gốc dữ liệu",
          definition: [
            "A record of the inputs and transformations behind a result.",
            "Bản ghi đầu vào và phép biến đổi tạo kết quả.",
          ],
          example: "Data lineage links the model to its training set.",
        },
      ],
      question: [
        "A model predicts risk at signup. Which training features are valid?",
        "Mô hình dự đoán rủi ro lúc đăng ký. Đặc trưng huấn luyện nào hợp lệ?",
      ],
      good: ["Values available at signup", "Giá trị có lúc đăng ký"],
      bad: ["Next month’s repayment status", "Tình trạng trả nợ tháng sau"],
      reason: [
        "Future information leaks the answer. Reconstruct features as they were at prediction time.",
        "Thông tin tương lai làm lộ đáp án. Dựng lại đặc trưng tại thời điểm dự đoán.",
      ],
      setup: [
        "A backfill reruns three dates after a tax correction.",
        "Tính bù ba ngày sau khi sửa thuế.",
      ],
      result: [
        "Replace the affected partitions or upsert by date and ID. Blind appends double-count records.",
        "Thay vùng bị ảnh hưởng hoặc cập nhật theo ngày và mã. Ghi nối mù sẽ đếm lặp.",
      ],
    },
  ],
  "12": [
    {
      title: ["Brokers and event logs", "Môi giới và nhật ký"],
      takeaway: [
        "Work queues assign jobs to consumers. Log brokers retain records and let groups track positions independently. Order typically holds within one partition.",
        "Hàng đợi giao việc cho bên nhận. Môi giới nhật ký giữ bản ghi để từng nhóm theo dõi vị trí độc lập. Thứ tự thường chỉ đảm bảo trong một phân vùng.",
      ],
      ideas: [
        {
          word: "offset",
          vi: "vị trí trong nhật ký",
          definition: [
            "A position in an ordered partition.",
            "Vị trí trong phân vùng có thứ tự.",
          ],
          example: "The consumer saves its offset after processing.",
        },
        {
          word: "retention",
          vi: "thời gian lưu giữ",
          definition: [
            "The rules governing how long records remain available.",
            "Quy tắc xác định bản ghi còn truy cập được bao lâu.",
          ],
          example: "Log retention must cover the recovery window.",
        },
      ],
      question: [
        "A new consumer needs yesterday’s events. What enables replay?",
        "Bên nhận mới cần sự kiện hôm qua. Điều gì cho phép đọc lại?",
      ],
      good: [
        "A retained log and a starting offset",
        "Nhật ký còn lưu và vị trí bắt đầu",
      ],
      bad: ["Only the latest acknowledgment", "Chỉ xác nhận mới nhất"],
      reason: [
        "Offsets locate records but cannot recover expired data. Check retention before promising replay.",
        "Vị trí giúp tìm bản ghi nhưng không phục hồi dữ liệu hết hạn. Kiểm tra thời gian lưu trước khi hứa phát lại.",
      ],
      setup: [
        "Two consumers save next offsets 70 and 90. The log starts at 80.",
        "Hai bên lưu vị trí kế tiếp 70 và 90. Nhật ký bắt đầu từ 80.",
      ],
      result: [
        "The first has a gap of ten entries. The second can resume if its offset is still in range.",
        "Bên đầu thiếu mười mục. Bên sau tiếp tục được nếu vị trí còn trong phạm vi.",
      ],
    },
    {
      title: ["Databases and streams", "Cơ sở dữ liệu và luồng"],
      takeaway: [
        "Change data capture transfers committed changes to downstream views. Combine a consistent snapshot with a corresponding log position to initialize the view.",
        "CDC chuyển thay đổi đã cam kết tới các góc nhìn hạ nguồn. Khởi tạo bằng ảnh chụp nhất quán cùng vị trí nhật ký tương ứng.",
      ],
      ideas: [
        {
          word: "change data capture",
          vi: "thu nhận thay đổi dữ liệu",
          definition: [
            "Extracting changes from a database for downstream processing.",
            "Trích thay đổi từ cơ sở dữ liệu cho xử lý phía sau.",
          ],
          example: "Change data capture updates the search index.",
        },
        {
          word: "tombstone",
          vi: "dấu xóa",
          definition: [
            "A record indicating that a key should be removed.",
            "Bản ghi báo một khóa cần được loại bỏ.",
          ],
          example: "The cache received a tombstone for the product.",
        },
      ],
      question: [
        "An index consumes inserts and updates only. Why do deleted products remain?",
        "Chỉ mục chỉ nhận thêm và sửa. Tại sao sản phẩm đã xóa vẫn còn?",
      ],
      good: ["Missing delete propagation", "Thiếu truyền thao tác xóa"],
      bad: ["Too many read replicas", "Quá nhiều bản sao đọc"],
      reason: [
        "An immutable change stream can represent deletion as a new fact. Consumers must apply it to their state.",
        "Luồng thay đổi bất biến có thể biểu diễn việc xóa bằng sự kiện mới. Bên nhận phải áp dụng vào trạng thái.",
      ],
      setup: [
        "A snapshot includes product 7. A later log entry deletes it.",
        "Ảnh chụp có sản phẩm 7. Mục nhật ký sau đó xóa sản phẩm.",
      ],
      result: [
        "Apply the deletion after loading the snapshot. Reversing that order can revive product 7.",
        "Áp dụng xóa sau khi tải ảnh. Đảo thứ tự có thể khôi phục nhầm sản phẩm 7.",
      ],
    },
    {
      title: ["Time and windows", "Thời gian và cửa sổ"],
      takeaway: [
        "A device can report yesterday’s event today. Event-time windows group by occurrence while processing-time windows group by arrival at the operator.",
        "Thiết bị có thể báo hôm nay về sự kiện hôm qua. Cửa sổ thời gian sự kiện nhóm theo lúc xảy ra, còn thời gian xử lý nhóm theo lúc xử lý.",
      ],
      ideas: [
        {
          word: "event time",
          vi: "thời gian sự kiện",
          definition: [
            "The timestamp of the underlying occurrence.",
            "Mốc thời gian sự việc xảy ra.",
          ],
          example: "We group purchases by event time.",
        },
        {
          word: "watermark",
          vi: "mốc tiến độ thời gian",
          definition: [
            "An estimate of how far event-time processing has advanced.",
            "Ước lượng tiến độ xử lý theo thời gian sự kiện.",
          ],
          example: "The watermark advanced past noon.",
        },
      ],
      question: [
        "A late purchase changes yesterday’s sales. What supports accurate historical reports?",
        "Đơn đến muộn làm đổi doanh thu hôm qua. Cách nào giữ báo cáo lịch sử chính xác?",
      ],
      good: ["Apply a correction to yesterday", "Điều chỉnh ngày hôm qua"],
      bad: ["Count it as today’s sale", "Tính vào ngày hôm nay"],
      reason: [
        "Define lateness limits, update old results or reconcile later. A watermark is only as reliable as its assumptions.",
        "Đặt giới hạn trễ, sửa kết quả cũ hoặc đối soát sau. Mốc tiến độ phụ thuộc giả định tạo ra nó.",
      ],
      setup: [
        "An event occurs at 09:59 and arrives at 10:04. Windows are hourly.",
        "Sự kiện xảy ra 09:59, đến lúc 10:04. Cửa sổ dài một giờ.",
      ],
      result: [
        "Event time assigns it to 09–10. Whether it is accepted depends on the late-event policy.",
        "Theo thời gian sự kiện nó thuộc 09–10. Việc nhận hay bỏ phụ thuộc chính sách trễ.",
      ],
    },
    {
      title: ["Stream joins and recovery", "Nối luồng và phục hồi"],
      takeaway: [
        "A stream–stream join retains matching events for a time range. Stream–table enrichment needs a version policy. Table–table joins maintain a changing result.",
        "Nối hai luồng giữ sự kiện trong khoảng thời gian. Nối luồng với bảng cần chính sách phiên bản. Nối hai bảng duy trì kết quả thay đổi.",
      ],
      ideas: [
        {
          word: "checkpoint",
          vi: "điểm kiểm tra",
          definition: [
            "A recoverable snapshot of processing state and input positions.",
            "Ảnh trạng thái xử lý và vị trí đầu vào dùng để phục hồi.",
          ],
          example: "The job resumed from a checkpoint.",
        },
        {
          word: "idempotence",
          vi: "tính lũy đẳng",
          definition: [
            "Repeated application has the same effect as one application.",
            "Áp dụng nhiều lần cho cùng hiệu ứng như một lần.",
          ],
          example: "Stable event IDs help implement idempotence.",
        },
      ],
      question: [
        "A process crashes after writing a result but before saving its position. How can a sink avoid duplicates?",
        "Tiến trình dừng sau ghi kết quả nhưng trước lưu vị trí. Đích tránh trùng thế nào?",
      ],
      good: [
        "Upsert by stable result ID",
        "Ghi cập nhật theo mã kết quả ổn định",
      ],
      bad: ["Append a fresh row on every retry", "Thêm dòng mới mỗi lần thử"],
      reason: [
        "Restoring state can replay inputs. Exactly-once effects require cooperation at the output boundary.",
        "Khôi phục có thể đọc lại đầu vào. Hiệu ứng đúng một lần cần sự phối hợp tại đích.",
      ],
      setup: [
        "A click follows an impression by six minutes. The join keeps only five minutes of history.",
        "Lượt nhấp sau lượt hiển thị sáu phút. Phép nối chỉ giữ lịch sử năm phút.",
      ],
      result: [
        "The pair will not match in that window. Extending retention increases state and recovery costs.",
        "Cặp này không khớp trong cửa sổ đó. Giữ lâu hơn tăng trạng thái và chi phí phục hồi.",
      ],
    },
  ],
  "13": [
    {
      title: ["Data integration", "Tích hợp dữ liệu"],
      takeaway: [
        "Derive search, caches and analytics from authoritative changes. Use batch for historical recomputation and streams for low-latency maintenance.",
        "Dựng tìm kiếm, bộ đệm và phân tích từ thay đổi chính thức. Dùng lô tính lại lịch sử và luồng cập nhật nhanh.",
      ],
      ideas: [
        {
          word: "derived view",
          vi: "góc nhìn phái sinh",
          definition: [
            "A representation computed from upstream facts.",
            "Biểu diễn tính từ dữ kiện nguồn.",
          ],
          example: "The derived view can be rebuilt from history.",
        },
        {
          word: "replay",
          vi: "phát lại",
          definition: [
            "Processing retained inputs again to reconstruct state.",
            "Xử lý lại đầu vào đã lưu để dựng trạng thái.",
          ],
          example: "Event replay rebuilt the rankings.",
        },
      ],
      question: [
        "A new ranking formula needs a full rebuild while orders continue. What preserves continuity?",
        "Công thức xếp hạng mới cần tính lại trong lúc đơn vẫn đến. Làm sao không gián đoạn?",
      ],
      good: [
        "Build alongside the old view then catch up",
        "Dựng song song rồi theo kịp thay đổi",
      ],
      bad: ["Stop collecting new events", "Ngừng thu sự kiện mới"],
      reason: [
        "Record a cutover position, apply later updates and validate before switching readers.",
        "Ghi mốc chuyển, áp dụng cập nhật sau mốc rồi kiểm tra trước khi chuyển bên đọc.",
      ],
      setup: [
        "A rebuild starts at offset 100. New changes reach 160 before it finishes.",
        "Dựng lại từ vị trí 100. Thay đổi mới đạt 160 khi hoàn tất.",
      ],
      result: [
        "If 100 is included, apply 101–160 before switching at that boundary and continue consuming.",
        "Nếu đã có 100, áp dụng 101–160 trước khi chuyển tại mốc đó rồi tiếp tục đọc.",
      ],
    },
    {
      title: ["Unbundling databases", "Tách chức năng cơ sở dữ liệu"],
      takeaway: [
        "A database maintains indexes internally. Composing a log, stream processor and separate stores moves recovery and visibility responsibilities into the application.",
        "Cơ sở dữ liệu tự duy trì chỉ mục. Khi ghép nhật ký, bộ xử lý luồng và kho riêng, ứng dụng phải quản lý phục hồi và thời điểm thấy dữ liệu.",
      ],
      ideas: [
        {
          word: "dataflow",
          vi: "luồng biến đổi dữ liệu",
          definition: [
            "Dependencies through which changes propagate to results.",
            "Các quan hệ phụ thuộc truyền thay đổi đến kết quả.",
          ],
          example: "The dataflow connects orders to invoices.",
        },
        {
          word: "subscription",
          vi: "đăng ký nhận thay đổi",
          definition: [
            "An ongoing request for updates to observed data.",
            "Yêu cầu nhận cập nhật liên tục cho dữ liệu theo dõi.",
          ],
          example: "The client renewed its subscription after reconnecting.",
        },
      ],
      question: [
        "A screen disconnects during updates. How should it resume safely?",
        "Màn hình mất kết nối giữa các cập nhật. Nên tiếp tục thế nào?",
      ],
      good: [
        "Resume from a known cursor or resnapshot",
        "Tiếp tục từ con trỏ đã biết hoặc chụp lại",
      ],
      bad: ["Listen only to future changes", "Chỉ nhận thay đổi tương lai"],
      reason: [
        "A snapshot plus gap-free updates bridges stored state and live observation. Handle expired cursors explicitly.",
        "Ảnh chụp và cập nhật không đứt quãng nối trạng thái lưu với quan sát trực tiếp. Xử lý rõ con trỏ hết hạn.",
      ],
      setup: [
        "A browser shows version 5 and reconnects when the server has version 9.",
        "Trình duyệt hiển thị bản 5 và nối lại khi máy chủ đã có bản 9.",
      ],
      result: [
        "Replay 6–9 or send a fresh snapshot. Starting with update 10 alone loses changes.",
        "Phát lại 6–9 hoặc gửi ảnh mới. Chỉ bắt đầu từ 10 làm mất thay đổi.",
      ],
    },
    {
      title: ["End-to-end correctness", "Tính đúng đắn đầu cuối"],
      takeaway: [
        "Transport guarantees cover a limited boundary. A business constraint must hold across the client, request retries, processing and external effects.",
        "Bảo đảm truyền tải có phạm vi giới hạn. Ràng buộc nghiệp vụ phải giữ từ máy khách, lần thử lại, xử lý tới tác động bên ngoài.",
      ],
      ideas: [
        {
          word: "invariant",
          vi: "điều kiện bất biến",
          definition: [
            "A property required to remain true across valid states.",
            "Thuộc tính phải đúng trong mọi trạng thái hợp lệ.",
          ],
          example: "Our invariant forbids selling the same seat twice.",
        },
        {
          word: "deduplication",
          vi: "loại trùng",
          definition: [
            "Recognizing repeated instances of the same logical input.",
            "Nhận diện nhiều bản của cùng đầu vào logic.",
          ],
          example: "Payment deduplication uses the purchase ID.",
        },
      ],
      question: [
        "Two clients reserve the last seat with different IDs. What prevents double booking?",
        "Hai khách đặt ghế cuối bằng mã khác nhau. Làm sao ngăn bán hai lần?",
      ],
      good: ["Serialize claims for that seat", "Tuần tự hóa yêu cầu theo ghế"],
      bad: [
        "Deduplicate each client’s retries only",
        "Chỉ loại lần thử lại của từng khách",
      ],
      reason: [
        "Distinct requests can still conflict. Enforce uniqueness at a shared decision point, such as a unique constraint.",
        "Yêu cầu riêng vẫn có thể xung đột. Áp đặt duy nhất tại điểm quyết định chung như ràng buộc duy nhất.",
      ],
      setup: [
        "Two orders use different request IDs but both claim seat A1.",
        "Hai đơn dùng mã yêu cầu khác nhau nhưng cùng đặt ghế A1.",
      ],
      result: [
        "Enforce uniqueness on (show, seat), in addition to deduplicating request IDs.",
        "Đặt ràng buộc duy nhất cho (suất, ghế), ngoài việc loại trùng mã yêu cầu.",
      ],
    },
    {
      title: ["Timeliness and integrity", "Kịp thời và toàn vẹn"],
      takeaway: [
        "A late view can catch up. A lost transaction may never repair itself. Track freshness separately from permanent corruption and verify outcomes end to end.",
        "Góc nhìn chậm có thể bắt kịp. Giao dịch mất có thể không tự phục hồi. Đo độ mới riêng với sai lệch lâu dài và kiểm tra đầu cuối.",
      ],
      ideas: [
        {
          word: "reconciliation",
          vi: "đối soát",
          definition: [
            "Comparing independent records to identify and correct differences.",
            "So sánh bản ghi độc lập để phát hiện và sửa chênh lệch.",
          ],
          example: "Nightly reconciliation found a missing payout.",
        },
        {
          word: "audit trail",
          vi: "dấu vết kiểm toán",
          definition: [
            "A record explaining the sequence behind an outcome.",
            "Bản ghi giải thích chuỗi hành động dẫn tới kết quả.",
          ],
          example: "The audit trail links each refund to an order.",
        },
      ],
      question: [
        "Lag is zero but balances disagree. Which check is useful?",
        "Độ trễ bằng không nhưng số dư lệch. Nên kiểm tra gì?",
      ],
      good: [
        "Recompute totals from original entries",
        "Tính lại từ bút toán gốc",
      ],
      bad: ["Wait for a lower lag value", "Đợi độ trễ thấp hơn"],
      reason: [
        "Caught up does not imply correct. Compare counts, sums and individual IDs at the same logical cutoff.",
        "Theo kịp chưa đảm bảo đúng. So số lượng, tổng và từng mã ở cùng mốc logic.",
      ],
      setup: [
        "The source contains 100 and 50. A view contains 90 and 60.",
        "Nguồn có 100 và 50. Góc nhìn có 90 và 60.",
      ],
      result: [
        "Counts and totals agree but both records differ. Compare per-key values or hashes.",
        "Số dòng và tổng khớp nhưng cả hai dòng sai. So giá trị hoặc mã băm từng khóa.",
      ],
    },
  ],
  "14": [
    {
      title: ["Prediction and discrimination", "Dự đoán và phân biệt đối xử"],
      takeaway: [
        "A prediction estimates patterns in historical data. Using it to deny an opportunity is a separate decision with unequal error costs.",
        "Dự đoán ước lượng mẫu từ dữ liệu lịch sử. Dùng nó để từ chối cơ hội là quyết định riêng có chi phí sai lầm khác nhau.",
      ],
      ideas: [
        {
          word: "proxy variable",
          vi: "biến đại diện",
          definition: [
            "A feature carrying information about another attribute.",
            "Đặc trưng mang thông tin về thuộc tính khác.",
          ],
          example: "A postcode can act as a proxy variable for income.",
        },
        {
          word: "false positive",
          vi: "dương tính giả",
          definition: [
            "A negative case incorrectly classified as positive.",
            "Trường hợp âm bị phân loại nhầm thành dương.",
          ],
          example: "A false positive blocked a legitimate payment.",
        },
      ],
      question: [
        "A risk model removes a sensitive field. What should be checked next?",
        "Mô hình rủi ro bỏ trường nhạy cảm. Kiểm tra gì tiếp?",
      ],
      good: [
        "Error rates across affected groups and related proxies",
        "Tỷ lệ lỗi giữa nhóm và biến đại diện liên quan",
      ],
      bad: ["Only overall accuracy", "Chỉ độ chính xác chung"],
      reason: [
        "Correlated inputs and selective labels can preserve disparities. Compare consequences as well as metrics.",
        "Đầu vào tương quan và nhãn chọn lọc có thể duy trì chênh lệch. So sánh cả hậu quả và chỉ số.",
      ],
      setup: [
        "Among 100 legitimate cases in each group, a model flags 2 in A and 10 in B.",
        "Trong 100 trường hợp hợp lệ mỗi nhóm, mô hình gắn cờ 2 ở A và 10 ở B.",
      ],
      result: [
        "False positive rates are 2% and 10%. The pooled 6% hides an eight-point gap.",
        "Tỷ lệ dương giả là 2% và 10%. Mức gộp 6% che chênh lệch tám điểm phần trăm.",
      ],
    },
    {
      title: ["Accountability and feedback", "Trách nhiệm và phản hồi"],
      takeaway: [
        "Decisions shape future observations. A scoring system can reinforce its earlier choices when only approved cases generate labels.",
        "Quyết định định hình quan sát tương lai. Hệ thống chấm điểm có thể củng cố lựa chọn cũ khi chỉ trường hợp được duyệt tạo ra nhãn.",
      ],
      ideas: [
        {
          word: "feedback loop",
          vi: "vòng phản hồi",
          definition: [
            "Outputs influencing future inputs to the same system.",
            "Đầu ra ảnh hưởng đến đầu vào tương lai của chính hệ thống.",
          ],
          example: "Recommendations created a feedback loop in click data.",
        },
        {
          word: "accountability",
          vi: "trách nhiệm giải trình",
          definition: [
            "An obligation to explain decisions and address their consequences.",
            "Nghĩa vụ giải thích quyết định và xử lý hệ quả.",
          ],
          example:
            "Clear ownership supports accountability for automated decisions.",
        },
      ],
      question: [
        "Rejected applicants have no repayment records. Can their defaults be inferred directly?",
        "Người bị từ chối không có lịch sử trả khoản vay này. Có suy ra trực tiếp việc vỡ nợ không?",
      ],
      good: [
        "No, the outcomes are unobserved",
        "Không, kết quả chưa được quan sát",
      ],
      bad: [
        "Yes, treat every rejection as default",
        "Có, coi mọi từ chối là vỡ nợ",
      ],
      reason: [
        "Selection changes the training population. Document missing evidence, audit outcomes and offer meaningful appeals.",
        "Việc chọn lọc làm đổi tập huấn luyện. Ghi nhận bằng chứng thiếu, kiểm toán kết quả và cho phép khiếu nại thực chất.",
      ],
      setup: [
        "A recommender shows A 100 times and B 10 times. A gets 10 clicks and B gets 2.",
        "Hệ gợi ý hiện A 100 lần và B 10 lần. A có 10 lượt nhấp còn B có 2.",
      ],
      result: [
        "Click rates are 10% and 20%. Exposure, position and small samples limit conclusions about preference.",
        "Tỷ lệ nhấp là 10% và 20%. Mức hiển thị, vị trí và mẫu nhỏ hạn chế kết luận về sở thích.",
      ],
    },
    {
      title: ["Tracking and consent", "Theo dõi và đồng thuận"],
      takeaway: [
        "Linking harmless observations can reveal sensitive patterns. Real choice depends on understandable purposes and the ability to decline without undue pressure.",
        "Liên kết quan sát tưởng vô hại có thể lộ mẫu nhạy cảm. Lựa chọn thực sự cần mục đích dễ hiểu và khả năng từ chối không bị ép buộc.",
      ],
      ideas: [
        {
          word: "consent",
          vi: "sự đồng ý",
          definition: [
            "An informed choice about a specified use of data.",
            "Lựa chọn có hiểu biết về mục đích dùng dữ liệu cụ thể.",
          ],
          example: "The app requests separate consent for optional analytics.",
        },
        {
          word: "purpose limitation",
          vi: "giới hạn mục đích",
          definition: [
            "Restricting data use to defined, compatible purposes.",
            "Giới hạn sử dụng dữ liệu vào mục đích xác định và tương thích.",
          ],
          example: "Purpose limitation guides decisions about data reuse.",
        },
      ],
      question: [
        "An app collects GPS for routing and proposes selling location histories. What needs review?",
        "Ứng dụng thu GPS để dẫn đường rồi đề xuất bán lịch sử vị trí. Cần xét gì?",
      ],
      good: [
        "The new purpose, legal basis and risks to individuals",
        "Mục đích mới, cơ sở pháp lý và rủi ro cá nhân",
      ],
      bad: ["Only storage cost", "Chỉ chi phí lưu trữ"],
      reason: [
        "Permission for routing does not automatically cover unrelated tracking. Assess alternatives that collect less.",
        "Cho phép dẫn đường không tự động bao gồm theo dõi khác mục đích. Cân nhắc phương án thu ít hơn.",
      ],
      setup: [
        "A weather app needs only a city but saves exact coordinates every minute.",
        "Ứng dụng thời tiết chỉ cần thành phố nhưng lưu tọa độ mỗi phút.",
      ],
      result: [
        "Offer manual city selection, limit retention and explain optional uses separately.",
        "Cho chọn thành phố thủ công, giới hạn lưu giữ và giải thích riêng từng mục đích tùy chọn.",
      ],
    },
    {
      title: ["Data, power and regulation", "Dữ liệu, quyền lực và luật lệ"],
      takeaway: [
        "Industrial history illustrates how widely shared benefits can coexist with costs imposed on others. Data systems also redistribute power between institutions and individuals.",
        "Lịch sử công nghiệp cho thấy lợi ích rộng rãi có thể đi kèm chi phí đẩy sang người khác. Hệ thống dữ liệu cũng phân bổ lại quyền lực giữa tổ chức và cá nhân.",
      ],
      ideas: [
        {
          word: "externality",
          vi: "tác động ngoại lai",
          definition: [
            "A cost or benefit experienced by others outside a decision.",
            "Chi phí hoặc lợi ích mà bên ngoài quyết định phải chịu hoặc nhận.",
          ],
          example: "Unpaid privacy costs are a negative externality.",
        },
        {
          word: "oversight",
          vi: "sự giám sát độc lập",
          definition: [
            "Review of activities by a body empowered to hold actors responsible.",
            "Việc xem xét hoạt động bởi bên có quyền yêu cầu giải trình.",
          ],
          example: "Independent oversight revealed gaps in enforcement.",
        },
      ],
      question: [
        "A platform sets its own safety targets and reports only successes. What strengthens accountability?",
        "Nền tảng tự đặt mục tiêu an toàn và chỉ báo cáo thành công. Cách nào tăng trách nhiệm giải trình?",
      ],
      good: [
        "Independent checks and enforceable remedies",
        "Kiểm tra độc lập và biện pháp khắc phục có thể thực thi",
      ],
      bad: [
        "More self-selected success stories",
        "Thêm câu chuyện thành công tự chọn",
      ],
      reason: [
        "Compare voluntary safeguards with enforceable duties. Ask who can inspect evidence, contest decisions and obtain redress.",
        "So sánh bảo vệ tự nguyện với nghĩa vụ bắt buộc. Xác định ai có quyền xem bằng chứng, phản đối và được khắc phục.",
      ],
      setup: [
        "A scoring system saves staff time but forces rejected users to spend hours appealing.",
        "Hệ thống chấm điểm tiết kiệm giờ nhân viên nhưng người bị từ chối mất nhiều giờ khiếu nại.",
      ],
      result: [
        "Measure appeal burden and correction rates alongside internal savings. Give an independent reviewer authority to reverse errors.",
        "Đo công sức khiếu nại và tỷ lệ sửa sai cùng mức tiết kiệm nội bộ. Cho bên độc lập quyền đảo quyết định sai.",
      ],
    },
  ],
};

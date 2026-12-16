// Original exercises. Section identifiers refer to the O’Reilly second edition.
type Pair = [english: string, vietnamese: string];
interface CaseQuestion {
  prompt: Pair;
  choices: [Pair, Pair, Pair];
  correctIndex: 0 | 1 | 2;
  explanation: Pair;
}
interface CaseStudy {
  sections: { fragment: string; title: string }[];
  note: Pair;
  scenario: Pair;
  questions: [CaseQuestion, CaseQuestion];
}
export const furtherReading: Record<number, { label: string; url: string }> = {
  "4": {
    label: "RocksDB · Tuning Guide",
    url: "https://github.com/facebook/rocksdb/wiki/RocksDB-Tuning-Guide",
  },
  "5": {
    label: "Apache Avro · Schema Resolution",
    url: "https://avro.apache.org/docs/1.12.0/specification/",
  },
  "6": {
    label: "Apache Cassandra · Dynamo",
    url: "https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo.html",
  },
  "7": {
    label: "MongoDB · Shard Keys",
    url: "https://www.mongodb.com/docs/manual/core/sharding-choose-a-shard-key/",
  },
  "8": {
    label: "PostgreSQL · Transaction Isolation",
    url: "https://www.postgresql.org/docs/current/transaction-iso.html",
  },
  "9": {
    label: "Martin Kleppmann · Distributed Locking",
    url: "https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html",
  },
  "10": {
    label: "Ongaro & Ousterhout · Raft §5.4.2",
    url: "https://raft.github.io/raft.pdf",
  },
  "11": {
    label: "Apache Spark · SQL Performance Tuning",
    url: "https://spark.apache.org/docs/latest/sql-performance-tuning.html",
  },
  "12": {
    label: "Apache Kafka · Delivery Semantics",
    url: "https://kafka.apache.org/41/design/design/",
  },
  "13": {
    label: "Martin Kleppmann · Using Logs",
    url: "https://martin.kleppmann.com/2015/05/27/logs-for-data-infrastructure.html",
  },
  "14": {
    label: "NIST · AI Risk Management Framework",
    url: "https://www.nist.gov/itl/ai-risk-management-framework",
  },
};
export const cases: Record<string, CaseStudy> = {
  "4.1": {
    sections: [
      {
        fragment: "sec_storage_log_structured",
        title: "Log-Structured Storage",
      },
      {
        fragment: "sec_storage_btree_lsm_comparison",
        title: "Comparing B-Trees and LSM-Trees",
      },
    ],
    note: [
      "Measure bytes written to storage per logical byte. Include compaction in steady state. A fast initial flush can hide a backlog that eventually stalls foreground writes.",
      "Đo số byte ghi xuống thiết bị trên mỗi byte dữ liệu logic. Tính cả gộp tệp khi tải ổn định. Ghi ban đầu nhanh có thể che lượng việc tồn khiến thao tác ghi sau đó bị chặn.",
    ],
    scenario: [
      "An LSM ingests 6 GB. Flushes write 6 GB and compactions write 18 GB. Ignore the recovery log.",
      "LSM nhận 6 GB. Ghi từ bộ nhớ ra tệp hết 6 GB, gộp tệp ghi thêm 18 GB. Bỏ qua nhật ký phục hồi.",
    ],
    questions: [
      {
        prompt: ["Write amplification?", "Hệ số khuếch đại ghi là bao nhiêu?"],
        choices: [
          ["3×", "3×"],
          ["4×", "4×"],
          ["24×", "24×"],
        ],
        correctIndex: 1,
        explanation: [
          "Divide all physical writes by incoming bytes. (6 + 18) / 6 = 4. Counting merges alone misses the first flush.",
          "Chia tổng byte ghi thực tế cho byte đầu vào. (6 + 18) / 6 = 4. Chỉ tính gộp tệp sẽ bỏ sót lần ghi đầu.",
        ],
      },
      {
        prompt: [
          "At 40 MB/s of sustained device writes, what logical rate fits at this ratio?",
          "Thiết bị duy trì 40 MB/s. Với tỷ lệ trên, tốc độ ghi logic tối đa là bao nhiêu?",
        ],
        choices: [
          ["40 MB/s", "40 MB/s"],
          ["160 MB/s", "160 MB/s"],
          ["10 MB/s", "10 MB/s"],
        ],
        correctIndex: 2,
        explanation: [
          "Each input byte consumes four bytes of bandwidth. This upper bound excludes other traffic and latency spikes.",
          "Mỗi byte đầu vào tốn bốn byte băng thông ghi. Cận trên này chưa tính tải khác và độ trễ đột biến.",
        ],
      },
    ],
  },
  "4.2": {
    sections: [
      {
        fragment: "sec_storage_b_trees",
        title: "B-Trees",
      },
      {
        fragment: "sec_storage_index_multicolumn",
        title: "Multicolumn and Secondary Indexes",
      },
      {
        fragment: "sec_storage_index_heap",
        title: "Storing Values Within the Index",
      },
      {
        fragment: "sec_storage_inmemory",
        title: "Keeping Everything in Memory",
      },
    ],
    note: [
      "A secondary index can store row pointers or additional values. Keeping a working set in RAM removes many disk reads, but index maintenance, recovery and memory consumption still matter.",
      "Chỉ mục phụ có thể lưu con trỏ đến dòng hoặc thêm giá trị. Giữ tập dữ liệu thường dùng trong RAM giảm đọc đĩa, nhưng vẫn tốn bộ nhớ, chi phí cập nhật chỉ mục và phục hồi.",
    ],
    scenario: [
      "A B-tree orders rows by (shop, date) and stores a row pointer. A report reads amount for one shop over a week.",
      "Cây B sắp theo (cửa hàng, ngày) và lưu con trỏ đến dòng. Báo cáo đọc số tiền của một cửa hàng trong một tuần.",
    ],
    questions: [
      {
        prompt: [
          "Which change lets the index supply all report values?",
          "Thay đổi nào giúp chỉ mục cung cấp đủ giá trị báo cáo?",
        ],
        choices: [
          ["Swap date and shop", "Đảo thứ tự ngày và cửa hàng"],
          ["Include amount at the leaves", "Lưu thêm số tiền ở lá"],
          ["Increase page size", "Tăng kích thước trang"],
        ],
        correctIndex: 1,
        explanation: [
          "The keys locate the interval. Only the additional payload supplies amount without fetching the row for that value.",
          "Khóa giúp định vị khoảng. Cần lưu thêm số tiền mới lấy được giá trị đó ngay trong chỉ mục.",
        ],
      },
      {
        prompt: [
          "What cost appears when only amount changes after including it?",
          "Khi chỉ số tiền thay đổi sau khi lưu thêm trường này, chi phí nào phát sinh?",
        ],
        choices: [
          ["Every key must be resorted", "Phải sắp xếp lại toàn bộ khóa"],
          ["The range becomes disjoint", "Khoảng truy vấn bị tách rời"],
          ["An index entry must change too", "Phải cập nhật cả mục chỉ mục"],
        ],
        correctIndex: 2,
        explanation: [
          "The key order is unchanged, but a stored copy of amount must be maintained. Wider entries also reduce page capacity.",
          "Thứ tự khóa giữ nguyên nhưng bản sao số tiền phải cập nhật. Mục rộng hơn cũng làm mỗi trang chứa ít mục hơn.",
        ],
      },
    ],
  },
  "4.3": {
    sections: [
      {
        fragment: "sec_cloud_data_warehouses",
        title: "Cloud Data Warehouses",
      },
      {
        fragment: "sec_storage_column",
        title: "Column-Oriented Storage",
      },
      {
        fragment: "sec_storage_vectorized",
        title: "Query Execution: Compilation and Vectorization",
      },
      {
        fragment: "sec_storage_materialized_views",
        title: "Materialized Views and Data Cubes",
      },
    ],
    note: [
      "Separate the cost of fetching columns from processing them. Vectorized operators handle batches of values, while a compiled query can specialize the loop. Neither makes an outdated aggregate fresh.",
      "Tách chi phí đọc cột khỏi chi phí xử lý. Toán tử vector xử lý từng lô giá trị, còn biên dịch truy vấn có thể tối ưu vòng lặp riêng. Cả hai đều không tự cập nhật bảng tổng hợp cũ.",
    ],
    scenario: [
      "A warehouse stores region (1 GB), sales (4 GB) and notes (95 GB) separately. Sum sales by region over all rows, without precomputed totals.",
      "Kho lưu riêng vùng (1 GB), doanh số (4 GB) và ghi chú (95 GB). Cần cộng doanh số theo vùng trên mọi dòng, chưa có tổng tính trước.",
    ],
    questions: [
      {
        prompt: [
          "How much column data must be scanned without pruning or caching?",
          "Không bỏ qua khối hay dùng cache, phải quét bao nhiêu dữ liệu cột?",
        ],
        choices: [
          ["5 GB", "5 GB"],
          ["4 GB", "4 GB"],
          ["100 GB", "100 GB"],
        ],
        correctIndex: 0,
        explanation: [
          "Grouping needs region as well as sales. The query never references notes.",
          "Phân nhóm cần cả vùng và doanh số. Truy vấn không dùng ghi chú.",
        ],
      },
      {
        prompt: [
          "Profiling shows high CPU dispatch cost per value. Which change directly targets it?",
          "CPU tốn nhiều công gọi toán tử cho từng giá trị. Cách nào tác động trực tiếp?",
        ],
        choices: [
          ["Run operators on batches", "Chạy toán tử theo lô"],
          ["Add warehouse storage", "Tăng dung lượng kho"],
          ["Replicate notes", "Nhân bản ghi chú"],
        ],
        correctIndex: 0,
        explanation: [
          "A vectorized loop amortizes dispatch across many rows. Additional storage does not change how often the operator runs.",
          "Vòng lặp vector chia chi phí gọi cho nhiều dòng. Tăng dung lượng không đổi số lần gọi toán tử.",
        ],
      },
    ],
  },
  "4.4": {
    sections: [
      {
        fragment: "sec_storage_multidimensional",
        title: "Multidimensional and Full-Text Indexes",
      },
      {
        fragment: "sec_storage_full_text",
        title: "Full-Text Search",
      },
      {
        fragment: "id94",
        title: "Vector Embeddings",
      },
    ],
    note: [
      "Distinguish the search objective from the retrieval algorithm. Token matches, geographic bounds and semantic proximity are different predicates. Test approximate search against an exact baseline using the same metric.",
      "Phân biệt mục tiêu tìm kiếm với thuật toán truy xuất. Khớp từ, giới hạn địa lý và gần nghĩa là các điều kiện khác nhau. Đánh giá tìm gần đúng bằng kết quả chính xác với cùng độ đo.",
    ],
    scenario: [
      "A catalog must match an exact product code and also suggest similar prose. Approximate search returns 15 of the exact top 20 in 20 results.",
      "Danh mục cần khớp chính xác mã sản phẩm và gợi ý mô tả gần nghĩa. Trong 20 kết quả gần đúng có 15 mục thuộc 20 láng giềng chính xác.",
    ],
    questions: [
      {
        prompt: [
          "Which path preserves exact code matching?",
          "Cách nào bảo toàn điều kiện khớp mã?",
        ],
        choices: [
          ["Closest embedding only", "Chỉ lấy vector gần nhất"],
          [
            "Equality lookup on the code",
            "Tra cứu bằng phép so sánh bằng trên mã",
          ],
          ["Stem the code and rank tokens", "Rút gọn từ trong mã rồi xếp hạng"],
        ],
        correctIndex: 1,
        explanation: [
          "Codes are identifiers. Token normalization can collapse distinctions and similarity does not enforce equality.",
          "Mã là định danh. Chuẩn hóa từ có thể làm mất khác biệt, còn độ tương đồng không bảo đảm bằng nhau.",
        ],
      },
      {
        prompt: ["What does the overlap establish?", "Phần giao cho biết gì?"],
        choices: [
          ["75% of users are satisfied", "75% người dùng hài lòng"],
          ["25% of codes are invalid", "25% mã không hợp lệ"],
          ["Recall@20 is 75%", "Recall@20 là 75%"],
        ],
        correctIndex: 2,
        explanation: [
          "15 / 20 measures recovery of exact neighbors. Relevance to users needs separate judgments.",
          "15 / 20 đo khả năng tìm lại láng giềng chính xác. Cần đánh giá riêng mức phù hợp với người dùng.",
        ],
      },
    ],
  },
  "5.1": {
    sections: [
      {
        fragment: "id98",
        title: "Language-Specific Formats",
      },
      {
        fragment: "sec_encoding_json",
        title: "JSON, XML, and Binary Variants",
      },
      {
        fragment: "sec_encoding_schemas",
        title: "The Merits of Schemas",
      },
    ],
    note: [
      "Check compatibility in both directions with actual old and new readers. A parser can accept the bytes yet silently alter meaning through rounding, missing fields or changed units.",
      "Kiểm tra cả hai chiều bằng trình đọc cũ và mới. Dữ liệu có thể giải mã được mà vẫn sai nghĩa do làm tròn, mất trường hay đổi đơn vị.",
    ],
    scenario: [
      "Version 2 reads historical JSON in cents. It starts writing dollars into the same numeric field. Version 1 still treats it as cents.",
      "Bản 2 đọc được JSON cũ tính bằng cent. Nó bắt đầu ghi đô la vào chính trường số đó. Bản 1 vẫn hiểu là cent.",
    ],
    questions: [
      {
        prompt: [
          "Which test catches the new risk?",
          "Phép thử nào phát hiện rủi ro mới?",
        ],
        choices: [
          ["New reader on old records", "Bản mới đọc dữ liệu cũ"],
          ["New reader on new records only", "Chỉ bản mới đọc dữ liệu mới"],
          ["Old reader on new records", "Bản cũ đọc dữ liệu mới"],
        ],
        correctIndex: 2,
        explanation: [
          "Forward compatibility asks how an older reader handles a newer writer. Parsing a valid number is insufficient.",
          "Tương thích xuôi xét bên đọc cũ với bên ghi mới. Đọc được số hợp lệ vẫn chưa đủ.",
        ],
      },
      {
        prompt: [
          "How can both readers serve a transition safely if unknown fields are ignored?",
          "Nếu trình đọc bỏ qua trường lạ, làm sao chuyển đổi an toàn?",
        ],
        choices: [
          [
            "Keep cents and add a separate dollar field",
            "Giữ cent và thêm trường đô la riêng",
          ],
          [
            "Rename cents and remove it immediately",
            "Đổi tên rồi bỏ ngay trường cent",
          ],
          [
            "Change the field to floating point",
            "Đổi kiểu trường sang số thực",
          ],
        ],
        correctIndex: 0,
        explanation: [
          "Keep the old contract until old consumers retire. Derive both values from one canonical amount to avoid divergent copies.",
          "Duy trì quy ước cũ đến khi ngừng trình đọc cũ. Tạo hai giá trị từ cùng số tiền gốc để tránh lệch nhau.",
        ],
      },
    ],
  },
  "5.2": {
    sections: [
      {
        fragment: "sec_encoding_protobuf",
        title: "Protocol Buffers",
      },
      {
        fragment: "sec_encoding_avro",
        title: "Avro",
      },
    ],
    note: [
      "A Protobuf tag identifies a field on the wire. Avro relies on the writer schema to parse bytes, then matches record fields by name during resolution. A reader default handles absence, not an incompatible type.",
      "Protobuf nhận diện trường qua số hiệu trong dữ liệu. Avro cần schema bên ghi để đọc byte, sau đó đối chiếu trường theo tên. Giá trị mặc định xử lý trường thiếu, không sửa kiểu bất tương thích.",
    ],
    scenario: [
      "An Avro writer has fields id and city. A reader expects city, id and a new string tier with no default. The writer schema is available.",
      "Bên ghi Avro có id và city. Bên đọc cần city, id và chuỗi tier mới không có giá trị mặc định. Có sẵn schema bên ghi.",
    ],
    questions: [
      {
        prompt: [
          "Why does resolution fail?",
          "Vì sao đối chiếu schema thất bại?",
        ],
        choices: [
          ["Fields changed order", "Đã đổi thứ tự trường"],
          [
            "Missing tier without a reader default",
            "Thiếu tier và bên đọc không có mặc định",
          ],
          [
            "The writer did not encode field names",
            "Bên ghi không mã hóa tên trường",
          ],
        ],
        correctIndex: 1,
        explanation: [
          "Record fields match by name once the writer schema is known. The reader needs a value for the absent field.",
          "Khi biết schema bên ghi, trường được ghép theo tên. Bên đọc cần giá trị cho trường còn thiếu.",
        ],
      },
      {
        prompt: [
          "Adding a valid reader default fixes old files. What happens to stored records?",
          "Thêm mặc định hợp lệ ở bên đọc giúp đọc tệp cũ. Dữ liệu lưu thay đổi thế nào?",
        ],
        choices: [
          ["They stay byte-for-byte unchanged", "Giữ nguyên từng byte"],
          ["They acquire a new field tag", "Có thêm số hiệu trường"],
          ["They are reordered on disk", "Đổi thứ tự trên đĩa"],
        ],
        correctIndex: 0,
        explanation: [
          "The reader supplies tier while decoding. Changing a reader schema does not rewrite history.",
          "Bên đọc bổ sung tier khi giải mã. Đổi schema đọc không ghi lại dữ liệu lịch sử.",
        ],
      },
    ],
  },
  "5.3": {
    sections: [
      {
        fragment: "sec_encoding_dataflow_db",
        title: "Dataflow Through Databases",
      },
      {
        fragment: "sec_encoding_dataflow_rpc",
        title: "Dataflow Through Services: REST and RPC",
      },
    ],
    note: [
      "A database connects releases separated in time. An RPC crosses a network as well. Treat replacing a record and retrying an operation as separate compatibility problems.",
      "Cơ sở dữ liệu nối các phiên bản cách nhau về thời gian. RPC còn đi qua mạng. Ghi đè bản ghi và thử lại thao tác là hai vấn đề riêng.",
    ],
    scenario: [
      "An old client fetches a profile with a new badge, drops unknown fields and sends a full replacement. The server commits but the reply is lost.",
      "Máy khách cũ tải hồ sơ có huy hiệu mới, bỏ trường lạ rồi gửi toàn bộ hồ sơ thay thế. Máy chủ đã ghi nhưng mất phản hồi.",
    ],
    questions: [
      {
        prompt: [
          "Which failure can occur even on the first successful request?",
          "Điều gì có thể xảy ra ngay khi yêu cầu đầu thành công?",
        ],
        choices: [
          ["A timeout undoes the write", "Hết hạn chờ làm giao dịch bị hủy"],
          ["Badge disappears", "Mất huy hiệu"],
          ["The new field is restored by JSON", "JSON tự khôi phục trường mới"],
        ],
        correctIndex: 1,
        explanation: [
          "Full replacement treats the omitted field as absent. A field mask can restrict changes to the edited fields.",
          "Thay thế toàn bộ có thể xóa trường bị bỏ qua. Danh sách trường được sửa giúp giới hạn thay đổi.",
        ],
      },
      {
        prompt: [
          "A retry also charges a fee. What prevents double charging?",
          "Nếu mỗi lần gọi còn thu phí, cách nào ngăn thu hai lần?",
        ],
        choices: [
          [
            "Atomically record a stable operation ID with the charge",
            "Ghi mã thao tác cố định và khoản phí trong cùng giao dịch nguyên tử",
          ],
          ["Send a fresh ID on retry", "Đổi mã khi gửi lại"],
          ["Extend the timeout", "Tăng thời gian chờ"],
        ],
        correctIndex: 0,
        explanation: [
          "The same logical request must be recognized after a lost reply. Longer waits only change the probability of a retry.",
          "Sau khi mất phản hồi vẫn phải nhận ra cùng một yêu cầu. Chờ lâu hơn chỉ thay đổi xác suất thử lại.",
        ],
      },
    ],
  },
  "5.4": {
    sections: [
      {
        fragment: "sec_encoding_dataflow_workflows",
        title: "Durable Execution and Workflows",
      },
      {
        fragment: "sec_encoding_dataflow_msg",
        title: "Event-Driven Architectures",
      },
    ],
    note: [
      "A durable workflow can replay decisions from recorded history. Effects outside its history need their own retry contract. Retained messages also extend the lifetime of an old encoding.",
      "Quy trình bền vững có thể phát lại quyết định từ lịch sử đã ghi. Tác động bên ngoài cần quy ước thử lại riêng. Thông điệp lưu lâu cũng kéo dài thời gian phải hỗ trợ định dạng cũ.",
    ],
    scenario: [
      "A workflow records payment success, calls a shipping service and crashes before recording its reply. A broker keeps order events for 90 days.",
      "Quy trình đã ghi nhận thanh toán, gọi dịch vụ giao hàng rồi sập trước khi lưu phản hồi. Broker giữ sự kiện đơn hàng 90 ngày.",
    ],
    questions: [
      {
        prompt: [
          "Which action has an uncertain outcome on recovery?",
          "Khi phục hồi, kết quả nào còn chưa rõ?",
        ],
        choices: [
          ["The recorded payment", "Thanh toán đã ghi nhận"],
          ["Both are definitely rolled back", "Cả hai chắc chắn đã hoàn tác"],
          ["Shipping", "Giao hàng"],
        ],
        correctIndex: 2,
        explanation: [
          "The service may have accepted the shipment. Reconcile by shipment ID before repeating the call.",
          "Dịch vụ có thể đã nhận đơn giao. Đối soát theo mã vận đơn trước khi gọi lại.",
        ],
      },
      {
        prompt: [
          "All producers upgraded yesterday. What should a consumer replay test include?",
          "Mọi bên phát đã nâng cấp hôm qua. Kiểm thử phát lại cần dữ liệu gì?",
        ],
        choices: [
          ["Only the newest schema", "Chỉ schema mới nhất"],
          ["Only events after restart", "Chỉ sự kiện sau khởi động lại"],
          [
            "Historical event versions still retained",
            "Các phiên bản sự kiện cũ vẫn còn lưu",
          ],
        ],
        correctIndex: 2,
        explanation: [
          "A replay can encounter older bytes for as long as they remain accessible, even after all writers upgrade.",
          "Khi còn truy cập được byte cũ, phát lại vẫn có thể gặp chúng dù mọi bên ghi đã nâng cấp.",
        ],
      },
    ],
  },
  "6.1": {
    sections: [
      {
        fragment: "sec_replication_sync_async",
        title: "Synchronous Versus Asynchronous Replication",
      },
      {
        fragment: "sec_replication_new_replica",
        title: "Setting Up New Followers",
      },
      {
        fragment: "sec_replication_failover",
        title: "Handling Node Outages",
      },
      {
        fragment: "sec_replication_implementation",
        title: "Implementation of Replication Logs",
      },
    ],
    note: [
      "Trace the acknowledgment path separately from promotion. Waiting for one follower protects a write only if recovery preserves a copy that received it. Replaying nondeterministic statements also requires care.",
      "Tách đường xác nhận ghi khỏi quy trình thăng cấp. Chờ một bản sao chỉ bảo vệ lần ghi nếu phục hồi giữ được bản đã nhận. Phát lại câu lệnh không tất định cũng cần chú ý.",
    ],
    scenario: [
      "Leader L and follower A persist entry 82. B has only 81. L acknowledges then fails. Operations promote B without catch-up.",
      "Lãnh đạo L và bản sao A lưu bền mục 82. B mới có 81. L xác nhận rồi sập. Đội vận hành đưa B lên mà chưa đồng bộ.",
    ],
    questions: [
      {
        prompt: [
          "Which acknowledged change can be absent from the new leader?",
          "Thay đổi đã xác nhận nào có thể thiếu ở lãnh đạo mới?",
        ],
        choices: [
          ["81 only", "Chỉ 81"],
          ["82", "82"],
          ["None because A acknowledged", "Không mục nào vì A đã xác nhận"],
        ],
        correctIndex: 1,
        explanation: [
          "B never received 82. A still has a copy, so missing from B need not mean irrecoverable.",
          "B chưa nhận 82. A vẫn còn bản sao nên thiếu trên B chưa hẳn là mất vĩnh viễn.",
        ],
      },
      {
        prompt: [
          "How should a log replicate a random discount chosen at L?",
          "Nhật ký nên sao chép mức giảm ngẫu nhiên đã chọn ở L thế nào?",
        ],
        choices: [
          ["Rerun random() at B", "Chạy lại random() ở B"],
          [
            "Use B’s replay time as the seed",
            "Dùng thời điểm phát lại ở B làm hạt giống",
          ],
          ["Record the chosen value", "Ghi giá trị đã chọn"],
        ],
        correctIndex: 2,
        explanation: [
          "Applying the actual row change avoids evaluating a nondeterministic expression differently on each follower.",
          "Ghi thay đổi thực tế tránh mỗi bản sao tính biểu thức ngẫu nhiên ra một giá trị khác.",
        ],
      },
    ],
  },
  "6.2": {
    sections: [
      {
        fragment: "sec_replication_lag",
        title: "Problems with Replication Lag",
      },
      {
        fragment: "id133",
        title: "Solutions for Replication Lag",
      },
    ],
    note: [
      "Track whose writes a client must see, whether reads can go backward and whether causes precede their effects. A log offset only compares positions in the same ordered history.",
      "Xác định cần thấy lần ghi của ai, lần đọc có được lùi lại và nguyên nhân có phải hiện trước kết quả. Chỉ so vị trí trong cùng một lịch sử có thứ tự.",
    ],
    scenario: [
      "A reader sees someone else’s post at offset 51. Its next read hits a follower at 48 on the same log. The reader never writes.",
      "Người đọc thấy bài của người khác ở vị trí 51, sau đó đọc từ bản sao ở 48 trên cùng nhật ký. Người này chưa từng ghi.",
    ],
    questions: [
      {
        prompt: [
          "Which guarantee rules out this regression?",
          "Bảo đảm nào loại trừ việc lùi phiên bản này?",
        ],
        choices: [
          ["Monotonic reads", "Đọc đơn điệu"],
          ["Read-your-writes alone", "Chỉ đọc được dữ liệu mình ghi"],
          ["Eventual convergence alone", "Chỉ hội tụ cuối cùng"],
        ],
        correctIndex: 0,
        explanation: [
          "The client has already observed 51 even though it wrote nothing. Eventual convergence permits temporary regression.",
          "Máy khách đã thấy 51 dù chưa ghi gì. Hội tụ cuối cùng vẫn cho phép tạm thời đọc lùi.",
        ],
      },
      {
        prompt: [
          "Which minimum position should the session request next?",
          "Phiên cần yêu cầu vị trí tối thiểu nào tiếp theo?",
        ],
        choices: [
          ["51", "51"],
          ["48", "48"],
          ["52", "52"],
        ],
        correctIndex: 0,
        explanation: [
          "Requiring at least 51 preserves the observed prefix. Requiring 52 may block waiting for a write that never occurs.",
          "Từ 51 trở lên giữ được phần lịch sử đã thấy. Chờ 52 có thể bị treo nếu không ai ghi thêm.",
        ],
      },
    ],
  },
  "6.3": {
    sections: [
      {
        fragment: "sec_replication_multi_dc",
        title: "Geographically Distributed Operation",
      },
      {
        fragment: "sec_replication_offline_clients",
        title: "Sync Engines and Local-First Software",
      },
      {
        fragment: "sec_replication_write_conflicts",
        title: "Dealing with Conflicting Writes",
      },
    ],
    note: [
      "Two edits are concurrent when neither incorporates the other. A deterministic winner can make replicas converge while discarding user intent. Specify how additions, removals and simultaneous edits interact.",
      "Hai chỉnh sửa đồng thời về nhân quả khi không bên nào đã thấy thay đổi kia. Chọn một bên thắng giúp hội tụ nhưng có thể làm mất ý người dùng. Cần quy định cách gộp thêm, xóa và sửa.",
    ],
    scenario: [
      "Two offline devices start with the same note. A edits its title, B edits its body. Each sends a whole document. B’s timestamp wins.",
      "Hai thiết bị ngoại tuyến có cùng ghi chú. A sửa tiêu đề, B sửa nội dung. Mỗi bên gửi cả tài liệu. Dấu thời gian B thắng.",
    ],
    questions: [
      {
        prompt: [
          "What is lost under whole-document last-write-wins?",
          "Nếu chọn cả tài liệu ghi cuối, mất gì?",
        ],
        choices: [
          ["B’s body", "Nội dung của B"],
          ["Neither edit", "Không mất gì"],
          ["A’s title", "Tiêu đề của A"],
        ],
        correctIndex: 2,
        explanation: [
          "B’s copy still contains the old title. Agreement on B’s copy can hide a lost edit.",
          "B vẫn chứa tiêu đề cũ. Các bản sao có thể đồng ý với B dù mất lần sửa của A.",
        ],
      },
      {
        prompt: [
          "What preserves both edits in this case?",
          "Cách nào giữ cả hai lần sửa trong trường hợp này?",
        ],
        choices: [
          ["Choose the longer document", "Chọn tài liệu dài hơn"],
          [
            "Merge changed fields relative to their common base",
            "Gộp trường thay đổi so với bản gốc chung",
          ],
          ["Synchronize device clocks", "Đồng bộ đồng hồ thiết bị"],
        ],
        correctIndex: 1,
        explanation: [
          "A three-way comparison finds disjoint changes. Two edits of the same field would still need a conflict policy.",
          "So ba phiên bản cho thấy hai trường sửa khác nhau. Nếu cùng sửa một trường vẫn cần quy tắc xử lý xung đột.",
        ],
      },
    ],
  },
  "6.4": {
    sections: [
      {
        fragment: "sec_replication_leaderless",
        title: "Leaderless Replication",
      },
      {
        fragment: "id411",
        title: "Writing to the Database When a Node Is Down",
      },
      {
        fragment: "sec_replication_leaderless_perf",
        title: "Single-Leader Versus Leaderless Replication Performance",
      },
      {
        fragment: "id151",
        title: "Multi-Region Operation",
      },
      {
        fragment: "sec_replication_concurrent",
        title: "Detecting Concurrent Writes",
      },
    ],
    note: [
      "The intersection proof assumes a fixed replica set. Temporary substitutes can restore write availability while breaking that proof. Separate detecting concurrent versions from repairing stale copies.",
      "Chứng minh giao nhau giả định tập bản sao cố định. Nút thay thế tạm giúp tiếp tục ghi nhưng có thể phá giả định đó. Phân biệt phát hiện phiên bản đồng thời với sửa bản sao cũ.",
    ],
    scenario: [
      "A key belongs to A, B, C. During a partition A and temporary host D accept a write. A read later reaches B and C before any repair.",
      "Khóa thuộc A, B, C. Khi mạng chia cắt, A và nút tạm D nhận ghi. Trước khi sửa bản sao, lần đọc đến B và C.",
    ],
    questions: [
      {
        prompt: [
          "How many nodes participated in both operations?",
          "Bao nhiêu nút tham gia cả hai thao tác?",
        ],
        choices: [
          ["0", "0"],
          ["1", "1"],
          ["2", "2"],
        ],
        correctIndex: 0,
        explanation: [
          "The sets {A,D} and {B,C} are disjoint. Applying 2 + 2 > 3 silently counts D as a home replica.",
          "Hai tập {A,D} và {B,C} rời nhau. Áp dụng 2 + 2 > 3 ở đây đã ngầm coi D là bản sao chính thức.",
        ],
      },
      {
        prompt: [
          "D held the change for B. What returns it when B recovers?",
          "D giữ thay đổi hộ B. Cơ chế nào chuyển lại khi B phục hồi?",
        ],
        choices: [
          ["Read repair between B and C alone", "Chỉ sửa khi đọc giữa B và C"],
          ["Hinted handoff from D to B", "Chuyển giao bản ghi tạm từ D sang B"],
          ["Electing a new leader", "Bầu lãnh đạo mới"],
        ],
        correctIndex: 1,
        explanation: [
          "D can forward the pending mutation. B and C cannot reconstruct a version neither has seen.",
          "D chuyển tiếp thay đổi đang chờ. B và C không thể dựng lại phiên bản cả hai đều chưa thấy.",
        ],
      },
    ],
  },
  "7.1": {
    sections: [
      {
        fragment: "sec_sharding_reasons",
        title: "Pros and Cons of Sharding",
      },
      {
        fragment: "sec_sharding_multitenancy",
        title: "Sharding for Multitenancy",
      },
    ],
    note: [
      "Choose a boundary using the distribution of requests and transactions. Equal row counts need not mean equal load. Splitting one tenant trades isolation of hot traffic for more complex tenant-wide queries.",
      "Chọn ranh giới theo phân bố yêu cầu và giao dịch. Số dòng bằng nhau chưa chắc tải bằng nhau. Chia một khách hàng lớn giúp tách tải nóng nhưng làm truy vấn toàn khách hàng phức tạp hơn.",
    ],
    scenario: [
      "One tenant sends 8,000 writes/s. Each shard leader handles 3,000. Assume perfect balance and no other traffic.",
      "Một khách hàng gửi 8.000 lần ghi/giây. Mỗi lãnh đạo mảnh xử lý 3.000. Giả sử cân bằng hoàn hảo và không có tải khác.",
    ],
    questions: [
      {
        prompt: [
          "Minimum shards for this tenant?",
          "Cần tối thiểu bao nhiêu mảnh cho khách hàng này?",
        ],
        choices: [
          ["2", "2"],
          ["8", "8"],
          ["3", "3"],
        ],
        correctIndex: 2,
        explanation: [
          "Two can handle only 6,000. Round 8,000 / 3,000 upward. Real deployments also need headroom.",
          "Hai mảnh chỉ chịu được 6.000. Làm tròn lên 8.000 / 3.000. Thực tế còn cần công suất dự phòng.",
        ],
      },
      {
        prompt: [
          "Which key can realize this split given many equally busy users?",
          "Khóa nào cho phép chia khi có nhiều người dùng tải tương đương?",
        ],
        choices: [
          ["Hash of tenant alone", "Chỉ băm khách hàng"],
          [
            "Tenant plus a bucket derived from user ID",
            "Khách hàng kèm nhóm băm theo mã người dùng",
          ],
          ["More read replicas of one shard", "Thêm bản sao đọc cho một mảnh"],
        ],
        correctIndex: 1,
        explanation: [
          "All writes share one tenant value. A second discriminator spreads them, but a tenant report may fan out.",
          "Mọi lần ghi cùng mã khách hàng. Thêm thành phần phân biệt giúp chia tải nhưng báo cáo tổng có thể phải đọc nhiều mảnh.",
        ],
      },
    ],
  },
  "7.2": {
    sections: [
      {
        fragment: "sec_sharding_key_range",
        title: "Sharding by Key Range",
      },
      {
        fragment: "sec_sharding_hash",
        title: "Sharding by Hash of Key",
      },
    ],
    note: [
      "Analyze both the newest insert and the common scan. A hash prefix can distribute independent series. Sorting inside that prefix preserves locality only for queries specifying it.",
      "Xét cả lần chèn mới nhất và truy vấn quét phổ biến. Tiền tố băm phân tán các chuỗi độc lập. Sắp bên trong tiền tố chỉ giữ tính cục bộ khi truy vấn xác định tiền tố.",
    ],
    scenario: [
      "A time-range shard owns each month. Thousands of devices send current readings. Most queries request the last hour for one device.",
      "Mỗi mảnh giữ một tháng. Hàng nghìn thiết bị gửi số đo hiện tại. Truy vấn chủ yếu lấy một giờ gần nhất của một thiết bị.",
    ],
    questions: [
      {
        prompt: [
          "Where do today’s inserts go?",
          "Dữ liệu hôm nay được chèn vào đâu?",
        ],
        choices: [
          ["The current month’s shard", "Mảnh tháng hiện tại"],
          ["All months evenly", "Đều trên mọi tháng"],
          ["One shard per device", "Mỗi thiết bị một mảnh"],
        ],
        correctIndex: 0,
        explanation: [
          "A monotonic time key puts fresh inserts at the newest end of the range regardless of device count.",
          "Khóa thời gian tăng dần dồn dữ liệu mới vào cuối miền khóa bất kể số thiết bị.",
        ],
      },
      {
        prompt: [
          "Which layout spreads device series and keeps each series ordered?",
          "Cách nào phân tán chuỗi thiết bị và vẫn giữ thứ tự từng chuỗi?",
        ],
        choices: [
          ["Hash every full timestamp", "Băm từng dấu thời gian"],
          ["Range by year alone", "Chỉ chia theo năm"],
          [
            "Route by hash(device), sort by device and time",
            "Định tuyến theo băm thiết bị, sắp theo thiết bị rồi thời gian",
          ],
        ],
        correctIndex: 2,
        explanation: [
          "The device fixes the route and its times stay adjacent. Hashing individual timestamps scatters a single series.",
          "Thiết bị xác định đường đi và số đo theo giờ nằm cạnh nhau. Băm từng thời điểm làm phân tán cùng một chuỗi.",
        ],
      },
    ],
  },
  "7.3": {
    sections: [
      {
        fragment: "sec_sharding_skew",
        title: "Skewed Workloads and Relieving Hot Spots",
      },
      {
        fragment: "sec_sharding_operations",
        title: "Operations: Automatic Versus Manual Rebalancing",
      },
    ],
    note: [
      "Moving partitions changes ownership, not the popularity of individual keys. Track bytes copied and requests per key during rebalancing. A slow node can worsen if moving its data consumes its last spare capacity.",
      "Đổi chủ mảnh không thay đổi tần suất từng khóa. Theo dõi lượng sao chép và yêu cầu mỗi khóa. Chuyển dữ liệu có thể làm nút chậm hơn nếu lấy hết công suất còn lại.",
    ],
    scenario: [
      "Four nodes own 40 equal buckets, 10 each. A fifth joins. One key produces half the requests.",
      "Bốn nút giữ 40 nhóm bằng nhau, mỗi nút 10 nhóm. Nút thứ năm tham gia. Một khóa tạo nửa số yêu cầu.",
    ],
    questions: [
      {
        prompt: [
          "Minimum bucket moves for equal counts?",
          "Cần chuyển ít nhất bao nhiêu nhóm để số nhóm bằng nhau?",
        ],
        choices: [
          ["10", "10"],
          ["8", "8"],
          ["32", "32"],
        ],
        correctIndex: 1,
        explanation: [
          "The new target is 40 / 5 = 8. Each original node gives up two buckets.",
          "Mục tiêu là 40 / 5 = 8. Mỗi nút cũ nhường hai nhóm.",
        ],
      },
      {
        prompt: [
          "Why might overload remain after moving buckets?",
          "Vì sao sau khi chuyển vẫn có thể quá tải?",
        ],
        choices: [
          [
            "A fifth node doubles all writes",
            "Nút thứ năm làm số lần ghi tăng gấp đôi",
          ],
          [
            "Equal bucket counts force equal traffic",
            "Số nhóm bằng nhau bắt buộc tải bằng nhau",
          ],
          ["The hot key still has one owner", "Khóa nóng vẫn chỉ có một chủ"],
        ],
        correctIndex: 2,
        explanation: [
          "A single key is indivisible under this routing rule. Splitting a counter would also change its read path.",
          "Quy tắc hiện tại không chia nhỏ một khóa. Nếu tách bộ đếm thì cách đọc tổng cũng thay đổi.",
        ],
      },
    ],
  },
  "7.4": {
    sections: [
      {
        fragment: "sec_sharding_routing",
        title: "Request Routing",
      },
      {
        fragment: "id171",
        title: "Local Secondary Indexes",
      },
      {
        fragment: "id172",
        title: "Global Secondary Indexes",
      },
    ],
    note: [
      "A local index follows the base partition. A global index has its own routing key and may lag. A fast lookup can still need a second hop to read the base row.",
      "Chỉ mục cục bộ đi cùng mảnh dữ liệu. Chỉ mục toàn cục có khóa định tuyến riêng và có thể trễ. Tra cứu nhanh vẫn có thể cần thêm một lượt đọc dòng gốc.",
    ],
    scenario: [
      "Products are split across 12 shards by ID. Each has a local color index. A new global color directory updates asynchronously.",
      "Sản phẩm chia theo ID trên 12 mảnh. Mỗi mảnh có chỉ mục màu cục bộ. Danh mục màu toàn cục mới cập nhật bất đồng bộ.",
    ],
    questions: [
      {
        prompt: [
          "Without the directory or pruning, how many shards must a complete red-product search consult?",
          "Không dùng danh mục hay loại trừ mảnh, tìm đủ sản phẩm đỏ phải hỏi bao nhiêu mảnh?",
        ],
        choices: [
          ["1", "1"],
          ["12", "12"],
          ["6", "6"],
        ],
        correctIndex: 1,
        explanation: [
          "The color is unrelated to ID placement. A local index accelerates each lookup without narrowing the set of shards.",
          "Màu không quyết định vị trí theo ID. Chỉ mục cục bộ tăng tốc từng lần tìm nhưng không giảm số mảnh phải hỏi.",
        ],
      },
      {
        prompt: [
          "A newly red item is missing from the directory. What should be checked first?",
          "Một món vừa chuyển đỏ chưa hiện trong danh mục. Nên kiểm tra gì trước?",
        ],
        choices: [
          ["Directory consumer lag", "Độ trễ bên cập nhật danh mục"],
          ["The number of B-tree levels", "Số tầng cây B"],
          ["Whether IDs are consecutive", "ID có liên tiếp không"],
        ],
        correctIndex: 0,
        explanation: [
          "The base write can become visible before the separate index update. Compare applied and source positions.",
          "Dòng gốc có thể hiện trước khi chỉ mục riêng cập nhật. So vị trí đã áp dụng với vị trí nguồn.",
        ],
      },
    ],
  },
  "8.1": {
    sections: [
      {
        fragment: "sec_transactions_acid",
        title: "The Meaning of ACID",
      },
      {
        fragment: "sec_transactions_multi_object",
        title: "Single-Object and Multi-Object Operations",
      },
    ],
    note: [
      "Define the invariant before drawing a transaction boundary. A database can commit every submitted statement atomically and still preserve a business error if the application omitted a required statement.",
      "Xác định bất biến trước khi chọn ranh giới giao dịch. Cơ sở dữ liệu có thể cam kết nguyên tử mọi lệnh đã nhận nhưng vẫn lưu sai nghiệp vụ nếu ứng dụng bỏ sót lệnh cần thiết.",
    ],
    scenario: [
      "A transfer debits 20 in transaction T1 and credits 20 in T2. T1 commits. The process crashes before T2 begins.",
      "Chuyển khoản trừ 20 ở giao dịch T1 và cộng 20 ở T2. T1 đã cam kết. Tiến trình sập trước khi T2 bắt đầu.",
    ],
    questions: [
      {
        prompt: [
          "What happened to the combined balance?",
          "Tổng số dư thay đổi thế nào?",
        ],
        choices: [
          ["Unchanged by ACID", "Giữ nguyên nhờ ACID"],
          ["Down by 20", "Giảm 20"],
          ["Up by 20", "Tăng 20"],
        ],
        correctIndex: 1,
        explanation: [
          "Durability preserves the committed debit. Atomicity applies separately to each transaction.",
          "Tính bền vững giữ khoản trừ đã cam kết. Tính nguyên tử áp dụng riêng cho mỗi giao dịch.",
        ],
      },
      {
        prompt: [
          "Both rows are in one database. Which change closes the crash gap?",
          "Hai dòng cùng cơ sở dữ liệu. Cách nào loại bỏ khoảng hở khi sập?",
        ],
        choices: [
          ["Raise isolation on T1 only", "Chỉ tăng mức cô lập T1"],
          ["Run T2 first in a separate commit", "Cam kết riêng T2 trước"],
          [
            "Commit debit and credit together",
            "Cam kết cả trừ và cộng cùng nhau",
          ],
        ],
        correctIndex: 2,
        explanation: [
          "One commit makes both effects survive or neither. Reversing order just reverses the error.",
          "Một lần cam kết giữ cả hai thay đổi hoặc không giữ cái nào. Đảo thứ tự chỉ đảo chiều sai lệch.",
        ],
      },
    ],
  },
  "8.2": {
    sections: [
      {
        fragment: "sec_transactions_read_committed",
        title: "Read Committed",
      },
      {
        fragment: "sec_transactions_snapshot_isolation",
        title: "Snapshot Isolation and Repeatable Read",
      },
      {
        fragment: "sec_transactions_lost_update",
        title: "Preventing Lost Updates",
      },
      {
        fragment: "sec_transactions_write_skew",
        title: "Write Skew and Phantoms",
      },
    ],
    note: [
      "Under statement-level read committed, successive statements can see different committed states. A transaction snapshot prevents that drift. Disjoint writes based on the same predicate can still produce write skew.",
      "Ở mức đọc đã cam kết với ảnh chụp từng lệnh, hai lệnh có thể thấy hai trạng thái đã cam kết khác nhau. Ảnh chụp toàn giao dịch tránh lệch này nhưng hai lần ghi khác dòng dựa vào cùng điều kiện vẫn có thể gây lệch ghi.",
    ],
    scenario: [
      "A report reads A = 60. A transfer moves 10 from A to B atomically, changing (60,40) to (50,50). The report then reads B = 50.",
      "Báo cáo đọc A = 60. Giao dịch chuyển nguyên tử 10 từ A sang B, đổi (60,40) thành (50,50). Sau đó báo cáo đọc B = 50.",
    ],
    questions: [
      {
        prompt: ["Which anomaly produced 110?", "Hiện tượng nào tạo tổng 110?"],
        choices: [
          ["Dirty read of an aborted write", "Đọc bẩn từ lần ghi bị hủy"],
          ["Lost update", "Mất cập nhật"],
          [
            "Read skew across committed snapshots",
            "Đọc lệch giữa các ảnh chụp đã cam kết",
          ],
        ],
        correctIndex: 2,
        explanation: [
          "Both numbers were committed at different times. No committed state ever totaled 110.",
          "Hai số đều đã cam kết nhưng ở hai thời điểm khác nhau. Không có trạng thái đã cam kết nào tổng 110.",
        ],
      },
      {
        prompt: [
          "With a stable snapshot taken at the first read, which B appears?",
          "Nếu cố định ảnh chụp từ lần đọc đầu thì B bằng bao nhiêu?",
        ],
        choices: [
          ["40", "40"],
          ["50", "50"],
          ["60", "60"],
        ],
        correctIndex: 0,
        explanation: [
          "The snapshot predates the transfer. It gives a consistent report without proving that all transactions are serializable.",
          "Ảnh chụp có trước chuyển khoản. Báo cáo nhất quán vẫn chưa chứng minh mọi giao dịch có thể tuần tự hóa.",
        ],
      },
    ],
  },
  "8.3": {
    sections: [
      {
        fragment: "sec_transactions_serial",
        title: "Actual Serial Execution",
      },
      {
        fragment: "sec_transactions_2pl",
        title: "Two-Phase Locking",
      },
      {
        fragment: "sec_transactions_ssi",
        title: "Serializable Snapshot Isolation",
      },
    ],
    note: [
      "Two-phase locking can block conflicting operations. Serializable snapshot isolation tracks dependencies and may abort transactions instead. Protect a predicate even when no matching row currently exists.",
      "Khóa hai pha có thể chặn thao tác xung đột. Cô lập ảnh chụp có thể tuần tự hóa (SSI) theo dõi phụ thuộc và có thể hủy giao dịch. Cần bảo vệ điều kiện ngay cả khi chưa có dòng khớp.",
    ],
    scenario: [
      "Two transactions each see no overlapping booking for a room and insert different row IDs for the same time. There is no exclusion constraint.",
      "Hai giao dịch đều thấy phòng chưa có đặt chỗ trùng giờ và chèn hai ID dòng khác nhau cho cùng khung giờ. Không có ràng buộc loại trừ.",
    ],
    questions: [
      {
        prompt: [
          "Why can ordinary snapshot isolation permit both?",
          "Vì sao cô lập ảnh chụp thông thường có thể cho cả hai qua?",
        ],
        choices: [
          [
            "They write distinct rows after the same absence check",
            "Họ ghi khác dòng sau cùng phép kiểm tra trống",
          ],
          ["They overwrite the same row", "Họ ghi đè cùng dòng"],
          [
            "One reads an uncommitted booking",
            "Một bên đọc đặt chỗ chưa cam kết",
          ],
        ],
        correctIndex: 0,
        explanation: [
          "The predicate changes when either inserts a matching row. Detecting only direct write conflicts misses this write skew.",
          "Chèn dòng phù hợp làm đổi kết quả điều kiện. Chỉ phát hiện xung đột ghi trực tiếp sẽ bỏ sót lệch ghi.",
        ],
      },
      {
        prompt: [
          "Under SSI one transaction aborts. What must a retry do?",
          "SSI hủy một giao dịch. Khi thử lại phải làm gì?",
        ],
        choices: [
          ["Repeat just the INSERT", "Chỉ lặp INSERT"],
          ["Reuse the old empty result", "Dùng lại kết quả trống cũ"],
          [
            "Recheck availability in a new transaction",
            "Kiểm tra lại phòng trong giao dịch mới",
          ],
        ],
        correctIndex: 2,
        explanation: [
          "A serial execution requires the second check to see the first booking. Retrying only the effect bypasses the rule.",
          "Khi chạy tuần tự, lần kiểm tra thứ hai phải thấy đặt chỗ đầu. Chỉ lặp phần ghi sẽ bỏ qua quy tắc.",
        ],
      },
    ],
  },
  "8.4": {
    sections: [
      {
        fragment: "sec_transactions_2pc",
        title: "Two-Phase Commit",
      },
      {
        fragment: "sec_transactions_xa",
        title: "Distributed Transactions Across Different Systems",
      },
      {
        fragment: "sec_transactions_internal",
        title: "Database-Internal Distributed Transactions",
      },
      {
        fragment: "id225",
        title: "Exactly-Once Message Processing Revisited",
      },
    ],
    note: [
      "Two-phase commit coordinates an outcome across participants. Two-phase locking controls interference. A transaction spanning database shards may still exclude a message broker or external payment service.",
      "Cam kết hai pha thống nhất kết quả giữa các bên. Khóa hai pha kiểm soát can nhiễu. Giao dịch qua nhiều mảnh vẫn có thể không bao gồm broker hay dịch vụ thanh toán bên ngoài.",
    ],
    scenario: [
      "Both shards prepare. The coordinator durably records COMMIT and tells A, then fails before telling B. An email service is outside the protocol.",
      "Cả hai mảnh đã chuẩn bị. Điều phối viên lưu bền COMMIT, báo A rồi sập trước khi báo B. Dịch vụ email nằm ngoài giao thức.",
    ],
    questions: [
      {
        prompt: [
          "What should recovery send to B?",
          "Khi phục hồi phải gửi gì cho B?",
        ],
        choices: [
          ["The recorded COMMIT", "COMMIT đã lưu"],
          ["ABORT after a timeout", "ABORT sau khi hết hạn"],
          [
            "A new vote to choose another decision",
            "Bỏ phiếu lại để chọn quyết định khác",
          ],
        ],
        correctIndex: 0,
        explanation: [
          "The durable decision is final. Reversing it at B could split the outcome across shards.",
          "Quyết định bền vững đã chốt. Đảo quyết định ở B có thể làm hai mảnh có kết quả trái nhau.",
        ],
      },
      {
        prompt: [
          "What additional design supports reliable email delivery despite retries?",
          "Cần thêm gì để gửi email tin cậy khi thử lại?",
        ],
        choices: [
          ["Longer database locks alone", "Chỉ giữ khóa cơ sở dữ liệu lâu hơn"],
          [
            "Transactional outbox and provider deduplication",
            "Outbox trong giao dịch và nhà cung cấp khử trùng lặp",
          ],
          ["Sending before prepare", "Gửi trước bước chuẩn bị"],
        ],
        correctIndex: 1,
        explanation: [
          "The outbox preserves intent. The provider must recognize repeated sends after uncertain acknowledgments.",
          "Outbox lưu ý định gửi. Nhà cung cấp cần nhận ra lần gửi lặp khi không rõ đã xác nhận chưa.",
        ],
      },
    ],
  },
  "9.1": {
    sections: [
      {
        fragment: "sec_distributed_tcp",
        title: "The Limitations of TCP",
      },
      {
        fragment: "sec_distributed_network_faults",
        title: "Network Faults in Practice",
      },
      {
        fragment: "id423",
        title: "Fault Detection",
      },
      {
        fragment: "sec_distributed_queueing",
        title: "Timeouts and Unbounded Delays",
      },
      {
        fragment: "sec_distributed_sync_networks",
        title: "Synchronous Versus Asynchronous Networks",
      },
    ],
    note: [
      "An acknowledgment at the transport layer does not establish application progress. Under unbounded delays a deadline is a decision to stop waiting. Aggressive retries add load precisely when queues are long.",
      "Xác nhận tầng truyền tải chưa chứng minh ứng dụng đã xử lý. Khi độ trễ không có cận trên, hạn chờ chỉ là lúc ngừng đợi. Thử lại liên tục làm tăng tải đúng lúc hàng đợi dài.",
    ],
    scenario: [
      "A server’s TCP stack acknowledges the bytes. The process pauses for 4 seconds. The client times out after 1 second.",
      "TCP phía máy chủ xác nhận đã nhận byte. Tiến trình dừng 4 giây. Máy khách hết hạn sau 1 giây.",
    ],
    questions: [
      {
        prompt: [
          "What can the client conclude from the TCP acknowledgment?",
          "Máy khách kết luận được gì từ xác nhận TCP?",
        ],
        choices: [
          ["The database committed", "Cơ sở dữ liệu đã cam kết"],
          ["The application rejected the request", "Ứng dụng từ chối yêu cầu"],
          ["The receiving stack got the bytes", "Tầng TCP đã nhận byte"],
        ],
        correctIndex: 2,
        explanation: [
          "The kernel can acknowledge data before the application even reads it.",
          "Nhân hệ điều hành có thể xác nhận trước khi ứng dụng đọc dữ liệu.",
        ],
      },
      {
        prompt: [
          "Thousands of clients retry together. Which policy reduces synchronized load?",
          "Hàng nghìn máy cùng thử lại. Chính sách nào giảm tải đồng loạt?",
        ],
        choices: [
          ["All retry every second", "Tất cả thử mỗi giây"],
          ["Remove the attempt limit", "Bỏ giới hạn số lần"],
          [
            "Bounded retries with backoff and jitter",
            "Giới hạn số lần, tăng dần thời gian chờ và thêm độ lệch ngẫu nhiên",
          ],
        ],
        correctIndex: 2,
        explanation: [
          "Spacing attempts and varying delays breaks synchronized bursts. It does not itself prevent duplicate effects.",
          "Giãn lần thử và thay đổi độ trễ giúp tránh dồn tải. Cách này tự nó không ngăn tác động lặp.",
        ],
      },
    ],
  },
  "9.2": {
    sections: [
      {
        fragment: "sec_distributed_monotonic_timeofday",
        title: "Monotonic Versus Time-of-Day Clocks",
      },
      {
        fragment: "sec_distributed_clock_accuracy",
        title: "Clock Synchronization and Accuracy",
      },
      {
        fragment: "sec_distributed_clocks_relying",
        title: "Relying on Synchronized Clocks",
      },
    ],
    note: [
      "Represent a wall-clock reading as a possible interval when an error bound is available. Overlapping intervals cannot establish real-time order. Use messages to establish causality and a local monotonic clock for durations.",
      "Khi có cận sai số, biểu diễn giờ đồng hồ bằng khoảng thời gian có thể xảy ra. Hai khoảng giao nhau chưa xác định được thứ tự thực. Dùng thông điệp để xác định nhân quả và đồng hồ đơn điệu cục bộ để đo thời lượng.",
    ],
    scenario: [
      "A records 100 ± 8 ms. B records 109 ± 8 ms on another machine, relative to the same epoch.",
      "A ghi 100 ± 8 ms. Máy B ghi 109 ± 8 ms theo cùng mốc thời gian.",
    ],
    questions: [
      {
        prompt: [
          "Which interval is possible for both events?",
          "Khoảng nào có thể chứa cả hai sự kiện?",
        ],
        choices: [
          ["92–100 ms", "92–100 ms"],
          ["101–108 ms", "101–108 ms"],
          ["109–117 ms", "109–117 ms"],
        ],
        correctIndex: 1,
        explanation: [
          "Intersect [92,108] with [101,117]. The nominal nine-millisecond difference cannot prove order.",
          "Lấy giao [92,108] với [101,117]. Chênh lệch danh nghĩa 9 ms chưa chứng minh được thứ tự.",
        ],
      },
      {
        prompt: [
          "Which extra observation establishes A before B?",
          "Quan sát bổ sung nào chứng minh A trước B?",
        ],
        choices: [
          ["B had a larger wall-clock value", "Đồng hồ B có số lớn hơn"],
          [
            "B processed a message sent after A before producing its event",
            "B xử lý thông điệp gửi sau A rồi mới tạo sự kiện",
          ],
          ["Both hosts used NTP", "Cả hai máy dùng NTP"],
        ],
        correctIndex: 1,
        explanation: [
          "The send and receive form a causal chain. Synchronization can reduce uncertainty without eliminating it.",
          "Gửi rồi nhận tạo chuỗi nhân quả. Đồng bộ có thể giảm sai số nhưng vẫn còn bất định.",
        ],
      },
    ],
  },
  "9.3": {
    sections: [
      {
        fragment: "sec_distributed_clocks_pauses",
        title: "Process Pauses",
      },
      {
        fragment: "sec_distributed_majority",
        title: "The Majority Rules",
      },
      {
        fragment: "sec_distributed_lock_fencing",
        title: "Distributed Locks and Leases",
      },
    ],
    note: [
      "A lease limits ownership in time, but cannot recall a packet already in flight. The protected resource must compare monotonically increasing ownership tokens and reject older epochs atomically with the write.",
      "Quyền thuê có thời hạn nhưng không thể thu hồi gói tin đang truyền. Tài nguyên cần so số hiệu quyền sở hữu tăng dần và từ chối thế hệ cũ trong cùng thao tác nguyên tử với ghi.",
    ],
    scenario: [
      "A sends a write with token 7 while its lease is valid. The packet is delayed. B obtains 8 and writes successfully before A’s packet arrives.",
      "A gửi ghi với số hiệu 7 khi quyền thuê còn hạn. Gói tin bị trễ. B nhận 8 và ghi thành công trước khi gói của A đến.",
    ],
    questions: [
      {
        prompt: [
          "Where must the stale write be stopped?",
          "Phải chặn lần ghi cũ ở đâu?",
        ],
        choices: [
          [
            "At storage when applying the operation",
            "Tại nơi lưu trữ khi áp dụng thao tác",
          ],
          ["At A before sending only", "Chỉ ở A trước khi gửi"],
          [
            "At the client after a successful write",
            "Ở máy khách sau khi ghi thành công",
          ],
        ],
        correctIndex: 0,
        explanation: [
          "A was authorized at send time. Storage has observed 8 and can reject 7 at the point of effect.",
          "A có quyền lúc gửi. Nơi lưu trữ đã thấy 8 nên có thể từ chối 7 ngay khi thực thi.",
        ],
      },
      {
        prompt: [
          "Why is a random unique owner ID insufficient on its own?",
          "Vì sao chỉ có ID chủ sở hữu ngẫu nhiên duy nhất vẫn chưa đủ?",
        ],
        choices: [
          ["It carries no takeover order", "Không cho biết thứ tự tiếp quản"],
          ["It always repeats after a pause", "Luôn bị lặp sau khi tạm dừng"],
          ["It prevents a majority vote", "Ngăn bỏ phiếu đa số"],
        ],
        correctIndex: 0,
        explanation: [
          "Distinct identifiers tell owners apart. A resource also needs evidence of which authority supersedes the other.",
          "ID phân biệt chủ sở hữu. Tài nguyên còn cần biết quyền nào thay thế quyền nào.",
        ],
      },
    ],
  },
  "9.4": {
    sections: [
      {
        fragment: "sec_distributed_byzantine",
        title: "Byzantine Faults",
      },
      {
        fragment: "sec_distributed_system_model",
        title: "System Model and Reality",
      },
      {
        fragment: "sec_distributed_formal",
        title: "Formal Methods and Randomized Testing",
      },
    ],
    note: [
      "Write down what a faulty node may do. A crash-only model excludes contradictory replies. Check safety under all modeled schedules and state separately what progress assumes about delivery.",
      "Ghi rõ nút lỗi được phép làm gì. Mô hình chỉ xét dừng hẳn loại trừ phản hồi mâu thuẫn. Kiểm tra an toàn với mọi lịch chạy trong mô hình và nêu riêng giả định truyền tin để có tiến triển.",
    ],
    scenario: [
      "A model permits crashes and message loss. A real node sends contradictory votes for one round to two peers.",
      "Mô hình cho phép sập và mất tin. Một nút thực tế gửi hai phiếu mâu thuẫn trong cùng vòng cho hai nút khác.",
    ],
    questions: [
      {
        prompt: ["Which assumption was exceeded?", "Giả định nào bị vượt quá?"],
        choices: [
          ["Bounded message size", "Kích thước tin có giới hạn"],
          ["Crash-only behavior", "Nút lỗi chỉ dừng hoạt động"],
          ["FIFO transport alone", "Chỉ thứ tự FIFO"],
        ],
        correctIndex: 1,
        explanation: [
          "Equivocation is Byzantine behavior. Delaying or losing an honest vote does not create two contradictory votes.",
          "Bỏ phiếu mâu thuẫn là hành vi Byzantine. Làm trễ hay mất phiếu trung thực không sinh hai phiếu trái ngược.",
        ],
      },
      {
        prompt: [
          "A bounded checker finds no disagreement in three-node runs up to ten steps. What follows?",
          "Bộ kiểm tra không tìm thấy bất đồng với ba nút trong tối đa mười bước. Kết luận gì?",
        ],
        choices: [
          [
            "No violation in the explored model and bound",
            "Chưa có vi phạm trong mô hình và giới hạn đã xét",
          ],
          ["All cluster sizes are safe", "Mọi kích cỡ cụm đều an toàn"],
          ["Every real run terminates", "Mọi lần chạy thực đều kết thúc"],
        ],
        correctIndex: 0,
        explanation: [
          "The explored states exclude larger runs and unmodeled faults. Agreement and termination are separate properties.",
          "Phạm vi này không gồm lần chạy lớn hơn hay lỗi ngoài mô hình. Đồng thuận về kết quả và khả năng kết thúc là hai thuộc tính riêng.",
        ],
      },
    ],
  },
  "10.1": {
    sections: [
      {
        fragment: "sec_consistency_lin_definition",
        title: "What Makes a System Linearizable?",
      },
      {
        fragment: "sec_consistency_linearizability_usage",
        title: "Relying on Linearizability",
      },
      {
        fragment: "sec_consistency_implementing_linearizable",
        title: "Implementing Linearizable Systems",
      },
      {
        fragment: "sec_linearizability_cost",
        title: "The Cost of Linearizability",
      },
    ],
    note: [
      "Place each operation at a single instant inside its interval. Respect the order of nonoverlapping calls, including reads by different clients. A partition can force an isolated replica to withhold a response.",
      "Đặt mỗi thao tác tại một thời điểm trong khoảng thực thi. Giữ thứ tự các lời gọi không chồng lấn, kể cả đọc từ nhiều máy khác nhau. Khi mạng bị chia cắt, bản sao cô lập có thể phải ngừng trả lời.",
    ],
    scenario: [
      "x starts at 0. A write of 1 spans times 1–9. Read R returns 1 at time 4. Read S starts at 5 and returns 0 at 6. No other writes occur.",
      "x ban đầu bằng 0. Ghi 1 từ thời điểm 1 đến 9. Lần đọc R trả 1 lúc 4. S bắt đầu lúc 5 và trả 0 lúc 6. Không có lần ghi khác.",
    ],
    questions: [
      {
        prompt: [
          "Can this history be linearized?",
          "Lịch sử này có tuyến tính hóa được không?",
        ],
        choices: [
          [
            "Yes, both reads overlap the write",
            "Có, cả hai lần đọc đều chồng lấn ghi",
          ],
          ["Yes, if clients differ", "Có, nếu khác máy khách"],
          ["No, R precedes S and has seen 1", "Không, R trước S và đã thấy 1"],
        ],
        correctIndex: 2,
        explanation: [
          "Returning 1 forces the write before R in the abstract order. S follows R, so it cannot return 0.",
          "Để R trả 1 thì ghi phải đứng trước R trong thứ tự trừu tượng. S sau R nên không thể trả 0.",
        ],
      },
      {
        prompt: [
          "If R instead returns 0, can both reads now be legal?",
          "Nếu R trả 0 thì cả hai lần đọc có thể hợp lệ không?",
        ],
        choices: [
          [
            "Yes, place the write after S before time 9",
            "Có, đặt lần ghi sau S và trước 9",
          ],
          ["No, the write began first", "Không, lần ghi bắt đầu trước"],
          ["No, reads must wait until 9", "Không, đọc phải chờ đến 9"],
        ],
        correctIndex: 0,
        explanation: [
          "A pending write may take effect after both reads. Invocation alone does not fix the linearization point.",
          "Lần ghi đang chạy có thể có hiệu lực sau cả hai lần đọc. Thời điểm gọi chưa ấn định điểm tuyến tính hóa.",
        ],
      },
    ],
  },
  "10.2": {
    sections: [
      {
        fragment: "sec_consistency_logical",
        title: "ID Generators and Logical Clocks",
      },
      {
        fragment: "sec_consistency_timestamps",
        title: "Logical Clocks",
      },
      {
        fragment: "sec_consistency_linearizable_id",
        title: "Linearizable ID Generators",
      },
    ],
    note: [
      "Lamport time preserves causal precedence in one direction. Sorting concurrent events by node ID gives a deterministic order. Allocating IDs in real-time order across disconnected writers requires stronger coordination.",
      "Thời gian Lamport bảo toàn thứ tự nhân quả một chiều. Phân xử bằng ID nút cho thứ tự xác định. Cấp ID theo thứ tự thời gian thực giữa các bên ghi mất liên lạc đòi hỏi phối hợp mạnh hơn.",
    ],
    scenario: [
      "Node P reserves IDs 1–100 and Q reserves 101–200. Q issues 101 and finishes before a new request at P receives 2.",
      "P giữ dải ID 1–100, Q giữ 101–200. Q cấp xong 101 rồi một yêu cầu mới ở P nhận 2.",
    ],
    questions: [
      {
        prompt: [
          "Which property fails for a strictly increasing linearizable allocator?",
          "Thuộc tính nào của bộ cấp số tăng nghiêm ngặt tuyến tính hóa bị vi phạm?",
        ],
        choices: [
          ["Uniqueness", "Tính duy nhất"],
          ["Disjoint allocation", "Các dải không giao nhau"],
          ["Real-time order", "Thứ tự thời gian thực"],
        ],
        correctIndex: 2,
        explanation: [
          "The later request gets a smaller number. Disjoint ranges ensure uniqueness without ordering completed operations globally.",
          "Yêu cầu sau nhận số nhỏ hơn. Các dải rời bảo đảm duy nhất nhưng không sắp toàn cục các thao tác đã hoàn thành.",
        ],
      },
      {
        prompt: [
          "P synchronizes its Lamport counter at 2 with a message stamped 101. What is the receive timestamp?",
          "P có đồng hồ Lamport bằng 2 và nhận tin đóng dấu 101. Mốc nhận là bao nhiêu?",
        ],
        choices: [
          ["102", "102"],
          ["101", "101"],
          ["3", "3"],
        ],
        correctIndex: 0,
        explanation: [
          "The receive event uses max(2,101) + 1. This orders the message path without coordinating unrelated calls.",
          "Sự kiện nhận dùng max(2,101) + 1. Cách này sắp đường truyền tin nhưng không phối hợp lời gọi độc lập.",
        ],
      },
    ],
  },
  "10.3": {
    sections: [
      {
        fragment: "sec_consistency_consensus",
        title: "Consensus",
      },
      {
        fragment: "sec_consistency_faces",
        title: "The Many Faces of Consensus",
      },
      {
        fragment: "sec_consistency_total_order",
        title: "Consensus in Practice",
      },
    ],
    note: [
      "A majority intersection is necessary but must be paired with voting and log rules. In Raft a leader counts replicas to commit entries from its own term directly. Earlier entries become committed through the log prefix.",
      "Ngoài giao đa số còn cần quy tắc bầu và nhật ký. Trong Raft, lãnh đạo đếm bản sao để cam kết trực tiếp mục thuộc nhiệm kỳ mình. Mục cũ được cam kết theo phần đầu nhật ký.",
    ],
    scenario: [
      "In a five-voter Raft group the term-4 leader sees a previously uncommitted term-2 entry on three nodes, including itself. No term-4 entry has committed.",
      "Cụm Raft năm nút. Lãnh đạo nhiệm kỳ 4 thấy mục chưa cam kết từ nhiệm kỳ 2 trên ba nút kể cả mình. Chưa có mục nhiệm kỳ 4 được cam kết.",
    ],
    questions: [
      {
        prompt: [
          "Can the leader commit that old entry merely by counting these copies?",
          "Có thể cam kết mục cũ chỉ bằng cách đếm các bản sao này không?",
        ],
        choices: [
          ["Yes, three is a majority", "Có, ba là đa số"],
          [
            "No, the entry is from a previous term",
            "Không, mục thuộc nhiệm kỳ trước",
          ],
          [
            "Yes, if the leader clock is newest",
            "Có, nếu đồng hồ lãnh đạo mới nhất",
          ],
        ],
        correctIndex: 1,
        explanation: [
          "Raft restricts direct commitment by counting to current-term entries. An older entry on a majority can still be vulnerable.",
          "Raft chỉ cho phép đếm để cam kết trực tiếp mục nhiệm kỳ hiện tại. Mục cũ trên đa số vẫn có thể bị thay thế.",
        ],
      },
      {
        prompt: [
          "What establishes commitment of this prefix?",
          "Điều gì bảo đảm cam kết phần đầu nhật ký này?",
        ],
        choices: [
          ["Wait one election timeout", "Chờ một hạn bầu cử"],
          ["Send a heartbeat to one follower", "Gửi nhịp tim cho một bản sao"],
          [
            "Commit a term-4 entry extending it",
            "Cam kết mục nhiệm kỳ 4 nối sau nó",
          ],
        ],
        correctIndex: 2,
        explanation: [
          "A committed current-term entry carries its matching preceding log with it. Elapsed time does not establish agreement.",
          "Mục nhiệm kỳ hiện tại đã cam kết kéo theo phần đầu khớp trước nó. Chỉ chờ thời gian trôi không tạo đồng thuận.",
        ],
      },
    ],
  },
  "10.4": {
    sections: [
      {
        fragment: "sec_consistency_total_order",
        title: "Consensus in Practice",
      },
      {
        fragment: "sec_consistency_coordination",
        title: "Coordination Services",
      },
    ],
    note: [
      "A coordination service can protect a small configuration with conditional writes. Watches signal that state may have changed. Treat durable transition history as a separate requirement.",
      "Dịch vụ điều phối có thể bảo vệ cấu hình nhỏ bằng ghi có điều kiện. Thông báo theo dõi báo trạng thái có thể đã đổi. Lưu lịch sử từng chuyển đổi là yêu cầu riêng.",
    ],
    scenario: [
      "Two clients read configuration version 20. A conditional update by one succeeds and creates 21. The second submits a conditional write expecting 20.",
      "Hai máy khách đọc cấu hình phiên bản 20. Một bên cập nhật có điều kiện thành công tạo 21. Bên kia ghi với điều kiện vẫn là 20.",
    ],
    questions: [
      {
        prompt: [
          "What should a linearizable version check return to the second writer?",
          "Kiểm tra phiên bản tuyến tính hóa phải trả gì cho bên thứ hai?",
        ],
        choices: [
          ["Success with silent overwrite", "Thành công và ghi đè âm thầm"],
          ["A version conflict", "Xung đột phiên bản"],
          [
            "Success if its local clock is later",
            "Thành công nếu giờ cục bộ muộn hơn",
          ],
        ],
        correctIndex: 1,
        explanation: [
          "The check and mutation are one atomic operation. The expected version no longer matches.",
          "Kiểm tra và sửa là một thao tác nguyên tử. Phiên bản kỳ vọng không còn khớp.",
        ],
      },
      {
        prompt: [
          "A watch coalesces notifications for 21–23. How can a client audit each change?",
          "Thông báo gộp các bản 21–23. Làm sao kiểm toán từng thay đổi?",
        ],
        choices: [
          ["Count watch callbacks", "Đếm số lần báo"],
          [
            "Consume retained version history",
            "Đọc lịch sử phiên bản được lưu",
          ],
          ["Read only the latest value", "Chỉ đọc giá trị mới nhất"],
        ],
        correctIndex: 1,
        explanation: [
          "A single notification may summarize multiple mutations. Reading 23 alone cannot reconstruct 21 and 22.",
          "Một thông báo có thể gộp nhiều thay đổi. Chỉ đọc 23 không dựng lại được 21 và 22.",
        ],
      },
    ],
  },
  "11.1": {
    sections: [
      {
        fragment: "sec_batch_log_analysis",
        title: "Simple Log Analysis",
      },
      {
        fragment: "sec_batch_custom_program",
        title: "Chain of Commands Versus Custom Program",
      },
      {
        fragment: "id292",
        title: "Sorting Versus In-Memory Aggregation",
      },
    ],
    note: [
      "Estimate the number of distinct keys before choosing an aggregation. A hash table grows with cardinality. External sorting spends disk I/O to bring identical keys together while bounding memory.",
      "Ước lượng số khóa phân biệt trước khi chọn cách tổng hợp. Bảng băm tăng theo số khóa. Sắp xếp ngoài dùng thêm I/O đĩa để gom khóa giống nhau trong giới hạn bộ nhớ.",
    ],
    scenario: [
      "An unsorted log contains paths /x, /y, /x. A pipeline extracts paths and runs uniq -c directly.",
      "Nhật ký chưa sắp có đường dẫn /x, /y, /x. Quy trình tách đường dẫn rồi chạy thẳng uniq -c.",
    ],
    questions: [
      {
        prompt: ["What does uniq -c emit for /x?", "uniq -c xuất gì cho /x?"],
        choices: [
          ["One count of 2", "Một dòng đếm 2"],
          ["Two separate counts of 1", "Hai dòng riêng mỗi dòng 1"],
          ["A count of 3", "Một dòng đếm 3"],
        ],
        correctIndex: 1,
        explanation: [
          "The command groups adjacent equal lines. The middle path breaks the run.",
          "Lệnh chỉ gộp dòng giống nhau liền kề. Đường dẫn ở giữa tách hai nhóm.",
        ],
      },
      {
        prompt: [
          "Distinct paths exceed RAM and disk space is ample. Which exact method bounds memory?",
          "Số đường dẫn khác nhau vượt RAM và còn dư đĩa. Cách đếm chính xác nào giới hạn bộ nhớ?",
        ],
        choices: [
          [
            "External sort then count adjacent runs",
            "Sắp xếp ngoài rồi đếm nhóm liền kề",
          ],
          [
            "One in-memory counter per path",
            "Mỗi đường dẫn một bộ đếm trong RAM",
          ],
          ["Sort only the final counts", "Chỉ sắp kết quả đếm cuối"],
        ],
        correctIndex: 0,
        explanation: [
          "Sort chunks and merge them. The final scan needs only the current key and count.",
          "Sắp từng khối rồi trộn. Khi quét cuối chỉ cần khóa hiện tại và bộ đếm.",
        ],
      },
    ],
  },
  "11.2": {
    sections: [
      {
        fragment: "sec_batch_dfs",
        title: "Distributed Filesystems",
      },
      {
        fragment: "id295",
        title: "Object Stores",
      },
      {
        fragment: "id296",
        title: "Distributed Job Orchestration",
      },
    ],
    note: [
      "A scheduler can retry a task, but data publication needs its own protocol. Separate immutable attempt outputs from the pointer naming a complete run. Remote object storage also changes the cost of rereading inputs.",
      "Bộ lập lịch có thể chạy lại tác vụ nhưng công bố dữ liệu cần giao thức riêng. Tách đầu ra bất biến từng lần chạy khỏi con trỏ đến bộ đầy đủ. Kho đối tượng từ xa cũng làm thay đổi chi phí đọc lại.",
    ],
    scenario: [
      "A batch has six partitions. P3 finishes on object storage but loses its acknowledgment. The scheduler reruns P3. Both attempts leave complete files.",
      "Lô có sáu phân vùng. P3 ghi xong lên kho đối tượng nhưng mất xác nhận. Bộ lập lịch chạy lại P3. Hai lần đều để lại tệp đầy đủ.",
    ],
    questions: [
      {
        prompt: [
          "What happens if a reader sums every file in the run directory?",
          "Nếu bên đọc cộng mọi tệp trong thư mục lần chạy thì sao?",
        ],
        choices: [
          [
            "The scheduler removes duplicates automatically",
            "Bộ lập lịch tự loại trùng",
          ],
          ["P3 contributes twice", "P3 được tính hai lần"],
          ["P3 contributes nothing", "P3 không được tính"],
        ],
        correctIndex: 1,
        explanation: [
          "Seven files represent six logical partitions. Listing files does not select a winning attempt.",
          "Bảy tệp biểu diễn sáu phân vùng logic. Liệt kê tệp chưa xác định lần chạy được chọn.",
        ],
      },
      {
        prompt: [
          "How can readers see exactly one complete version?",
          "Làm sao để người đọc thấy đúng một phiên bản đầy đủ?",
        ],
        choices: [
          [
            "Publish every attempt path as it finishes",
            "Công bố từng đường dẫn ngay khi xong",
          ],
          ["Wait a fixed minute before listing", "Chờ một phút rồi liệt kê"],
          [
            "Atomically publish a manifest with one file per partition",
            "Công bố nguyên tử danh sách chọn một tệp mỗi phân vùng",
          ],
        ],
        correctIndex: 2,
        explanation: [
          "Validate coverage and select one output per partition before switching the manifest pointer. Waiting does not resolve duplicates.",
          "Kiểm tra đủ phân vùng và chọn mỗi nơi một tệp trước khi đổi con trỏ danh sách. Chờ không xử lý trùng lặp.",
        ],
      },
    ],
  },
  "11.3": {
    sections: [
      {
        fragment: "sec_batch_mapreduce",
        title: "MapReduce",
      },
      {
        fragment: "sec_batch_dataflow",
        title: "Dataflow Engines",
      },
      {
        fragment: "sec_shuffle",
        title: "Shuffling Data",
      },
      {
        fragment: "sec_batch_join",
        title: "Joins and Grouping",
      },
      {
        fragment: "sec_batch_query_lanauges",
        title: "Query Languages",
      },
      {
        fragment: "id305",
        title: "DataFrames",
      },
    ],
    note: [
      "Inspect the physical plan behind a DataFrame join. A shuffle groups matching keys on a worker. Broadcasting avoids moving the large side when each worker can hold the small side. A popular key can dominate a reducer.",
      "Xem kế hoạch thực thi phép nối DataFrame. Shuffle gom khóa khớp về một máy. Broadcast tránh di chuyển bảng lớn khi mỗi máy chứa được bảng nhỏ. Một khóa phổ biến có thể làm một tác vụ reduce quá tải.",
    ],
    scenario: [
      "A 2 TB fact table joins a 10 MB lookup table on 50 workers. The lookup fits in memory on each. One key occurs in 60% of fact rows.",
      "Bảng sự kiện 2 TB nối bảng tra 10 MB trên 50 máy. Mỗi máy đủ RAM cho bảng tra. Một khóa chiếm 60% dòng sự kiện.",
    ],
    questions: [
      {
        prompt: [
          "What is the total lookup payload received if each worker gets one full copy?",
          "Tổng dung lượng bảng tra các máy nhận nếu mỗi máy lấy một bản?",
        ],
        choices: [
          ["500 MB", "500 MB"],
          ["10 MB", "10 MB"],
          ["2 TB", "2 TB"],
        ],
        correctIndex: 0,
        explanation: [
          "50 × 10 MB = 500 MB across recipients. This measures delivered payload, independent of network topology.",
          "50 × 10 MB = 500 MB trên tất cả bên nhận. Đây là dữ liệu đích nhận, không phụ thuộc cấu trúc mạng.",
        ],
      },
      {
        prompt: [
          "What risk arises if both sides instead shuffle solely by that key?",
          "Nếu đổi sang shuffle cả hai bảng chỉ theo khóa đó thì rủi ro gì?",
        ],
        choices: [
          ["Every worker gets 60% of all rows", "Mỗi máy nhận 60% mọi dòng"],
          [
            "The hash splits equal keys evenly",
            "Hàm băm chia đều các khóa bằng nhau",
          ],
          [
            "One partition gets most fact rows",
            "Một phân vùng nhận phần lớn dòng sự kiện",
          ],
        ],
        correctIndex: 2,
        explanation: [
          "Equal keys route together for the join. More buckets alone cannot divide a single hot key.",
          "Khóa bằng nhau được đưa về cùng nơi để nối. Chỉ tăng số nhóm không chia được một khóa nóng.",
        ],
      },
    ],
  },
  "11.4": {
    sections: [
      {
        fragment: "sec_batch_etl_usage",
        title: "Extract–Transform–Load",
      },
      {
        fragment: "sec_batch_olap",
        title: "Analytics",
      },
      {
        fragment: "id308",
        title: "Machine Learning",
      },
      {
        fragment: "sec_batch_serving_derived",
        title: "Serving Derived Data",
      },
    ],
    note: [
      "Reproducibility depends on versions of inputs, code and time-dependent lookups. Training also requires features available at the prediction time. Serve rebuilt outputs by switching versions after validation.",
      "Tái lập kết quả cần phiên bản đầu vào, mã và dữ liệu tra theo thời gian. Huấn luyện còn cần đặc trưng có sẵn tại lúc dự đoán. Chỉ chuyển sang đầu ra dựng lại sau khi kiểm tra.",
    ],
    scenario: [
      "A January fraud model is rebuilt in March. A join uses today’s customer status, which includes February investigations.",
      "Mô hình gian lận tháng 1 được dựng lại tháng 3. Phép nối lấy trạng thái khách hàng hiện tại đã gồm điều tra tháng 2.",
    ],
    questions: [
      {
        prompt: [
          "Why might offline evaluation look unusually good?",
          "Vì sao đánh giá ngoại tuyến có thể tốt bất thường?",
        ],
        choices: [
          ["The batch read files sequentially", "Lô đọc tệp tuần tự"],
          [
            "There were too few output partitions",
            "Có quá ít phân vùng đầu ra",
          ],
          [
            "Future information leaked into features",
            "Thông tin tương lai lọt vào đặc trưng",
          ],
        ],
        correctIndex: 2,
        explanation: [
          "A January prediction could not use February findings. The model can learn clues to the answer unavailable at serving time.",
          "Dự đoán tháng 1 không thể dùng kết quả tháng 2. Mô hình có thể học dấu hiệu chưa tồn tại khi chạy thật.",
        ],
      },
      {
        prompt: [
          "Which join makes historical features defensible?",
          "Phép nối nào phù hợp cho đặc trưng lịch sử?",
        ],
        choices: [
          [
            "Latest version known by each prediction time",
            "Bản mới nhất đã biết tại từng thời điểm dự đoán",
          ],
          ["Newest version at rebuild time", "Bản mới nhất lúc dựng lại"],
          [
            "Earliest version created after the event",
            "Bản đầu tiên tạo sau sự kiện",
          ],
        ],
        correctIndex: 0,
        explanation: [
          "Use a point-in-time lookup that respects availability. Pin those input versions for later reruns.",
          "Tra theo thời điểm dữ liệu thật sự sẵn có. Cố định phiên bản đầu vào để có thể chạy lại.",
        ],
      },
    ],
  },
  "12.1": {
    sections: [
      {
        fragment: "sec_stream_messaging",
        title: "Messaging Systems",
      },
      {
        fragment: "sec_stream_log",
        title: "Log-Based Message Brokers",
      },
    ],
    note: [
      "Distinguish delivery to a worker from retention for future readers. A log position belongs to a partition. Independent groups can replay only records still retained, and ordering does not automatically span partitions.",
      "Phân biệt giao việc cho máy xử lý với lưu dữ liệu cho người đọc sau. Vị trí nhật ký thuộc từng phân vùng. Mỗi nhóm chỉ phát lại được phần còn lưu và thứ tự không tự mở rộng qua nhiều phân vùng.",
    ],
    scenario: [
      "Partition P retains offsets 40 through 99 inclusive. Group A’s next offset is 70. Group B’s is 35.",
      "Phân vùng P giữ vị trí từ 40 đến hết 99. Vị trí đọc tiếp của nhóm A là 70, của B là 35.",
    ],
    questions: [
      {
        prompt: [
          "How many retained records can A read from its next offset, assuming no gaps?",
          "Nếu không có khoảng trống, A còn đọc được bao nhiêu bản từ vị trí tiếp theo?",
        ],
        choices: [
          ["29", "29"],
          ["30", "30"],
          ["60", "60"],
        ],
        correctIndex: 1,
        explanation: [
          "Count 70 through 99 inclusively. A next offset is the first unread record.",
          "Đếm cả 70 và 99. Vị trí tiếp theo chính là bản đầu chưa đọc.",
        ],
      },
      {
        prompt: [
          "B needs every missing event. What must it do about 35–39?",
          "B cần đủ từng sự kiện. Phải xử lý 35–39 thế nào?",
        ],
        choices: [
          [
            "Reset to 40 and claim full replay",
            "Đặt lại về 40 và coi như phát lại đủ",
          ],
          [
            "Recover them from another retained source",
            "Khôi phục từ nguồn khác còn lưu",
          ],
          ["Copy A’s current offset", "Sao chép vị trí hiện tại của A"],
        ],
        correctIndex: 1,
        explanation: [
          "Changing a cursor cannot restore deleted records. A snapshot can restore state but may omit individual events.",
          "Đổi con trỏ không phục hồi bản đã xóa. Ảnh chụp có thể phục hồi trạng thái nhưng thiếu từng sự kiện.",
        ],
      },
    ],
  },
  "12.2": {
    sections: [
      {
        fragment: "sec_stream_sync",
        title: "Keeping Systems in Sync",
      },
      {
        fragment: "sec_stream_cdc",
        title: "Change Data Capture",
      },
      {
        fragment: "sec_stream_immutability",
        title: "State, Streams, and Immutability",
      },
    ],
    note: [
      "A change log can rebuild a current view provided that the starting snapshot and subsequent changes meet at one boundary. History compacted to the last value per key no longer answers every historical question.",
      "Nhật ký thay đổi dựng lại được trạng thái hiện tại nếu ảnh chụp và phần thay đổi tiếp theo khớp tại một ranh giới. Chỉ giữ giá trị cuối mỗi khóa sẽ mất khả năng trả lời một số câu hỏi lịch sử.",
    ],
    scenario: [
      "A snapshot includes offset 200 and price 10. Offset 201 changes price to 12, and 202 deletes the product.",
      "Ảnh chụp gồm vị trí 200 với giá 10. Vị trí 201 đổi giá thành 12, vị trí 202 xóa sản phẩm.",
    ],
    questions: [
      {
        prompt: [
          "What is the correct initialized search state after processing through 202?",
          "Chỉ mục tìm kiếm đúng sau khi xử lý đến hết 202 là gì?",
        ],
        choices: [
          ["Product absent", "Không còn sản phẩm"],
          ["Product at 12", "Sản phẩm giá 12"],
          ["Product at 10", "Sản phẩm giá 10"],
        ],
        correctIndex: 0,
        explanation: [
          "Load the snapshot then apply 201 and 202 in order. Applying the snapshot last would revive the product.",
          "Nạp ảnh chụp rồi áp dụng lần lượt 201 và 202. Nạp ảnh chụp cuối cùng sẽ làm sản phẩm hiện lại.",
        ],
      },
      {
        prompt: [
          "After compaction only a deletion marker remains for this key. Which question needs extra history?",
          "Sau gộp chỉ còn dấu xóa cho khóa này. Câu nào cần thêm lịch sử?",
        ],
        choices: [
          ["What was the price at 201?", "Giá ở 201 là bao nhiêu?"],
          ["Is there a current product?", "Hiện còn sản phẩm không?"],
          [
            "Should the current index remove the key?",
            "Có cần xóa khóa khỏi chỉ mục hiện tại không?",
          ],
        ],
        correctIndex: 0,
        explanation: [
          "The marker records deletion but contains no intermediate prices. Retain history separately for audits.",
          "Dấu xóa không chứa giá trung gian. Muốn kiểm toán cần lưu riêng lịch sử.",
        ],
      },
    ],
  },
  "12.3": {
    sections: [
      {
        fragment: "sec_stream_processing",
        title: "Processing Streams",
      },
      {
        fragment: "sec_stream_uses",
        title: "Uses of Stream Processing",
      },
      {
        fragment: "sec_stream_time",
        title: "Reasoning About Time",
      },
    ],
    note: [
      "Choose window membership by the business clock. A watermark estimates event-time progress. Specify separately how late updates are handled and when old state is discarded.",
      "Chọn cửa sổ theo mốc thời gian nghiệp vụ. Watermark ước lượng tiến độ thời gian sự kiện. Quy định riêng cách xử lý cập nhật trễ và lúc loại trạng thái cũ.",
    ],
    scenario: [
      "A payment occurs at 09:58 and arrives at 10:07. The event-time watermark is 10:04. The 09:00–10:00 window accepts corrections until watermark 10:05.",
      "Thanh toán lúc 09:58, đến lúc 10:07. Watermark đang ở 10:04. Cửa sổ 09:00–10:00 nhận sửa đến khi watermark đạt 10:05.",
    ],
    questions: [
      {
        prompt: [
          "Which event-time window owns the payment?",
          "Thanh toán thuộc cửa sổ thời gian sự kiện nào?",
        ],
        choices: [
          ["09:00–10:00", "09:00–10:00"],
          ["10:00–11:00", "10:00–11:00"],
          ["Both windows", "Cả hai"],
        ],
        correctIndex: 0,
        explanation: [
          "The occurrence time determines membership in nonoverlapping hourly windows. Arrival time matters for a processing-time report.",
          "Thời điểm phát sinh quyết định cửa sổ giờ không chồng lấn. Giờ đến dùng cho báo cáo theo thời gian xử lý.",
        ],
      },
      {
        prompt: [
          "Is a correction still accepted under this rule?",
          "Theo quy tắc này còn nhận sửa không?",
        ],
        choices: [
          ["No, arrival is after 10:05", "Không, giờ đến sau 10:05"],
          [
            "No, a watermark forbids late data",
            "Không, có watermark là cấm dữ liệu trễ",
          ],
          [
            "Yes, watermark 10:04 is before 10:05",
            "Có, watermark 10:04 trước 10:05",
          ],
        ],
        correctIndex: 2,
        explanation: [
          "This policy compares the cleanup threshold to the watermark. Processing time has already passed 10:05 but does not trigger cleanup here.",
          "Ngưỡng dọn trạng thái so với watermark. Giờ xử lý đã qua 10:05 nhưng không quyết định dọn trong ví dụ này.",
        ],
      },
    ],
  },
  "12.4": {
    sections: [
      {
        fragment: "sec_stream_joins",
        title: "Stream Joins",
      },
      {
        fragment: "sec_stream_fault_tolerance",
        title: "Fault Tolerance",
      },
    ],
    note: [
      "A windowed join keeps unmatched records until later matches become inadmissible. Recovery must restore that state consistently with input positions. External effects require a cooperating sink or a deduplication key.",
      "Phép nối theo cửa sổ giữ bản chưa khớp đến khi không còn nhận cặp mới. Phục hồi phải khớp trạng thái với vị trí đầu vào. Tác động bên ngoài cần nơi nhận phối hợp hoặc khóa khử trùng lặp.",
    ],
    scenario: [
      "An impression at 12:00 is checkpointed. A click at 12:04 matches within five minutes. The processor bills an external service then crashes before its next checkpoint.",
      "Lượt hiển thị lúc 12:00 đã nằm trong điểm phục hồi. Lượt nhấp 12:04 khớp trong năm phút. Hệ thống tính phí bên ngoài rồi sập trước điểm phục hồi kế tiếp.",
    ],
    questions: [
      {
        prompt: [
          "Why can recovery produce the same pair again?",
          "Vì sao phục hồi có thể tạo lại cùng cặp?",
        ],
        choices: [
          [
            "Checkpointing deletes both events",
            "Điểm phục hồi xóa cả hai sự kiện",
          ],
          [
            "The clock creates a new impression",
            "Đồng hồ tạo lượt hiển thị mới",
          ],
          [
            "Restored impression and replayed click match again",
            "Lượt hiển thị phục hồi khớp lại với lượt nhấp phát lại",
          ],
        ],
        correctIndex: 2,
        explanation: [
          "Recovery restores join state before the click and resumes input there. Recomputing the join is expected.",
          "Phục hồi lấy trạng thái nối trước lần nhấp và tiếp tục đọc từ đó. Phép nối được tính lại theo thiết kế.",
        ],
      },
      {
        prompt: [
          "Each distinct pair should bill once. Which key should the billing service deduplicate atomically?",
          "Mỗi cặp khác nhau tính phí một lần. Bên thu phí cần khử trùng nguyên tử theo khóa nào?",
        ],
        choices: [
          ["A fresh attempt UUID", "UUID mới mỗi lần thử"],
          ["Impression ID plus click ID", "ID hiển thị kèm ID nhấp"],
          ["Only the day", "Chỉ ngày"],
        ],
        correctIndex: 1,
        explanation: [
          "The pair stays stable across attempts. A new ID hides duplicates while a day combines unrelated charges.",
          "Cặp ID giữ nguyên qua các lần thử. ID mới che bản trùng còn ngày gộp nhầm nhiều khoản.",
        ],
      },
    ],
  },
  "13.1": {
    sections: [
      {
        fragment: "sec_future_integration",
        title: "Data Integration",
      },
      {
        fragment: "id447",
        title: "Combining Specialized Tools by Deriving Data",
      },
      {
        fragment: "sec_future_batch_streaming",
        title: "Batch and Stream Processing",
      },
    ],
    note: [
      "Rebuilding a view requires a matching boundary between historical input and live changes. Keep one authoritative order per relevant key. Validate the new view before switching readers and keep consuming afterward.",
      "Dựng lại khung nhìn cần ranh giới khớp giữa lịch sử và thay đổi trực tiếp. Giữ thứ tự chuẩn cho từng khóa cần thiết. Kiểm tra bản mới trước khi chuyển người đọc và tiếp tục nhận cập nhật sau đó.",
    ],
    scenario: [
      "A search rebuild loads a snapshot through offset 500 inclusive. The source advances to 560 while the rebuild runs. Offsets are contiguous on one log.",
      "Dựng lại chỉ mục từ ảnh chụp đến hết vị trí 500. Nguồn tăng đến 560 trong lúc dựng. Vị trí liên tiếp trên một nhật ký.",
    ],
    questions: [
      {
        prompt: [
          "Which range closes the initial gap without reapplying a record?",
          "Khoảng nào bù đủ thiếu hụt mà không lặp bản ghi?",
        ],
        choices: [
          ["500–560", "500–560"],
          ["502–560", "502–560"],
          ["501–560", "501–560"],
        ],
        correctIndex: 2,
        explanation: [
          "500 is already reflected. Apply the next 60 changes including both boundary records 501 and 560.",
          "500 đã có trong ảnh chụp. Áp dụng 60 thay đổi tiếp theo, gồm cả 501 và 560.",
        ],
      },
      {
        prompt: [
          "The source adds 30 changes/s while replay processes 40/s. How long to clear the 60-change gap at constant rates?",
          "Nguồn thêm 30 thay đổi/giây, phát lại xử lý 40/giây. Mất bao lâu để bù 60 thay đổi nếu tốc độ không đổi?",
        ],
        choices: [
          ["1.5 s", "1,5 giây"],
          ["2 s", "2 giây"],
          ["6 s", "6 giây"],
        ],
        correctIndex: 2,
        explanation: [
          "Net progress is 40 − 30 = 10 changes/s. Dividing by replay speed alone ignores incoming writes.",
          "Tốc độ rút ngắn là 40 − 30 = 10 thay đổi/giây. Chỉ chia cho tốc độ phát lại sẽ bỏ sót ghi mới.",
        ],
      },
    ],
  },
  "13.2": {
    sections: [
      {
        fragment: "sec_future_unbundling",
        title: "Unbundling Databases",
      },
      {
        fragment: "id453",
        title: "Composing Data Storage Technologies",
      },
      {
        fragment: "sec_future_dataflow",
        title: "Designing Applications Around Dataflow",
      },
      {
        fragment: "sec_future_observing",
        title: "Observing Derived State",
      },
    ],
    note: [
      "Treat a client cache as another derived copy. A snapshot needs a cursor belonging to that same snapshot. A subscription must cover the interval between taking the snapshot and receiving live updates.",
      "Coi cache máy khách là một bản dẫn xuất. Ảnh chụp cần con trỏ khớp chính ảnh đó. Đăng ký nhận tin phải bao phủ khoảng giữa lúc chụp và lúc bắt đầu nhận trực tiếp.",
    ],
    scenario: [
      "A browser receives a snapshot at version 30. Before it subscribes, versions 31 and 32 arrive at the server. The live feed starts at 33.",
      "Trình duyệt nhận ảnh chụp phiên bản 30. Trước lúc đăng ký, máy chủ đã có 31 và 32. Luồng trực tiếp bắt đầu ở 33.",
    ],
    questions: [
      {
        prompt: [
          "What breaks if updates are incremental deltas?",
          "Nếu mỗi cập nhật chỉ chứa phần thay đổi, lỗi gì xảy ra?",
        ],
        choices: [
          ["Changes 31 and 32 are missing", "Thiếu thay đổi 31 và 32"],
          [
            "33 necessarily contains every prior change",
            "33 chắc chắn chứa mọi thay đổi trước",
          ],
          [
            "The snapshot becomes version 33 automatically",
            "Ảnh chụp tự chuyển thành 33",
          ],
        ],
        correctIndex: 0,
        explanation: [
          "A delta assumes a previous state. Applying 33 directly to 30 may create a state that never existed.",
          "Phần thay đổi giả định một trạng thái trước đó. Áp 33 thẳng lên 30 có thể tạo trạng thái chưa từng tồn tại.",
        ],
      },
      {
        prompt: [
          "History through 32 has expired. How can the client recover current state?",
          "Lịch sử đến hết 32 đã hết hạn. Làm sao khôi phục trạng thái hiện tại?",
        ],
        choices: [
          [
            "Increment its local version without changing data",
            "Chỉ tăng số phiên bản cục bộ",
          ],
          [
            "Fetch a fresh snapshot with a resumable cursor",
            "Tải ảnh chụp mới có con trỏ tiếp tục",
          ],
          ["Replay delta 33 twice", "Phát lại thay đổi 33 hai lần"],
        ],
        correctIndex: 1,
        explanation: [
          "A new consistent baseline replaces inaccessible history. Resume from its cursor to avoid another gap.",
          "Mốc nhất quán mới thay lịch sử không còn truy cập được. Tiếp tục từ con trỏ đó để tránh khoảng trống mới.",
        ],
      },
    ],
  },
  "13.3": {
    sections: [
      {
        fragment: "sec_future_correctness",
        title: "Aiming for Correctness",
      },
      {
        fragment: "sec_future_end_to_end",
        title: "The End-to-End Argument for Databases",
      },
      {
        fragment: "sec_future_constraints",
        title: "Enforcing Constraints",
      },
    ],
    note: [
      "Deduplicating retries and enforcing uniqueness answer different questions. The client identifies one logical attempt. The authoritative store must also coordinate conflicting attempts for the same scarce resource.",
      "Khử yêu cầu lặp và bảo đảm duy nhất trả lời hai câu hỏi khác nhau. Máy khách nhận diện một ý định. Kho dữ liệu chuẩn còn phải phân xử các ý định khác nhau cùng tranh tài nguyên hữu hạn.",
    ],
    scenario: [
      "Two regions accept distinct request IDs for the last ticket. Each region independently checks its stale local view. The first client also retries after a timeout.",
      "Hai vùng nhận hai mã yêu cầu khác nhau cho vé cuối. Mỗi vùng kiểm tra bản cục bộ đã trễ. Máy khách đầu còn gửi lại khi hết hạn chờ.",
    ],
    questions: [
      {
        prompt: [
          "Which action identifies the first client’s retry?",
          "Cách nào nhận ra yêu cầu lặp của khách đầu?",
        ],
        choices: [
          ["Generate a new ID for every attempt", "Mỗi lần thử tạo mã mới"],
          ["Use only the region name", "Chỉ dùng tên vùng"],
          ["Reuse its original request ID", "Dùng lại mã yêu cầu gốc"],
        ],
        correctIndex: 2,
        explanation: [
          "A stable ID lets the service return a recorded result for the same logical operation. Region names conflate many clients.",
          "Mã ổn định cho phép trả kết quả đã lưu của cùng thao tác. Tên vùng gộp nhầm nhiều khách.",
        ],
      },
      {
        prompt: [
          "Overselling is forbidden. What arbitrates the two distinct requests?",
          "Cấm bán vượt số vé. Cách nào phân xử hai yêu cầu khác nhau?",
        ],
        choices: [
          [
            "Deduplication by request ID alone",
            "Chỉ khử trùng theo mã yêu cầu",
          ],
          [
            "A single authoritative conditional claim for the ticket",
            "Giành vé có điều kiện tại một nơi quyết định duy nhất",
          ],
          ["Merge both confirmations later", "Gộp hai xác nhận sau"],
        ],
        correctIndex: 1,
        explanation: [
          "Both IDs are valid. The invariant concerns ticket ownership, so the contested transition must be coordinated before confirmation.",
          "Cả hai mã đều hợp lệ. Bất biến liên quan quyền sở hữu vé nên phải phân xử trước khi xác nhận.",
        ],
      },
    ],
  },
  "13.4": {
    sections: [
      {
        fragment: "sec_future_integrity",
        title: "Timeliness and Integrity",
      },
      {
        fragment: "sec_future_verification",
        title: "Trust, but Verify",
      },
    ],
    note: [
      "Freshness metrics measure delay. Integrity checks compare independent evidence for the same logical point in time. Totals catch some failures but can conceal compensating errors across keys.",
      "Chỉ số độ mới đo độ trễ. Kiểm tra toàn vẹn đối chiếu bằng chứng độc lập tại cùng mốc logic. Tổng số phát hiện được một số lỗi nhưng có thể che sai lệch bù trừ giữa các khóa.",
    ],
    scenario: [
      "At offset 900 the ledger shows A = 70 and B = 30. The view at 900 shows A = 60 and B = 40. No work is pending.",
      "Ở vị trí 900, sổ cái ghi A = 70, B = 30. Bản dẫn xuất cùng vị trí ghi A = 60, B = 40. Không còn việc chờ.",
    ],
    questions: [
      {
        prompt: [
          "Which monitor detects this discrepancy?",
          "Phép kiểm tra nào phát hiện sai lệch?",
        ],
        choices: [
          ["Total balance only", "Chỉ kiểm tổng số dư"],
          ["Per-account comparison at 900", "Đối chiếu từng tài khoản tại 900"],
          ["Consumer lag only", "Chỉ kiểm độ trễ tiêu thụ"],
        ],
        correctIndex: 1,
        explanation: [
          "The totals both equal 100 and the offsets match. The individual errors of −10 and +10 cancel.",
          "Hai tổng đều bằng 100 và vị trí khớp. Sai số −10 và +10 triệt tiêu nhau.",
        ],
      },
      {
        prompt: [
          "What is the strongest next diagnostic step if original events are retained?",
          "Nếu còn sự kiện gốc, bước chẩn đoán tiếp theo tốt nhất là gì?",
        ],
        choices: [
          [
            "Independently replay and compare per-key transitions",
            "Phát lại độc lập và so từng thay đổi theo khóa",
          ],
          ["Wait until lag is zero", "Chờ độ trễ về 0"],
          ["Change the displayed total to 100", "Đổi tổng hiển thị thành 100"],
        ],
        correctIndex: 0,
        explanation: [
          "Independent reconstruction can locate the first divergence. An up-to-date cursor alone cannot repair a wrong transformation.",
          "Dựng lại độc lập giúp tìm điểm lệch đầu tiên. Con trỏ theo kịp không tự sửa phép biến đổi sai.",
        ],
      },
    ],
  },
  "14.1": {
    sections: [
      {
        fragment: "id389",
        title: "Predictive Analytics",
      },
      {
        fragment: "id390",
        title: "Bias and Discrimination",
      },
    ],
    note: [
      "Choose denominators according to who bears the harm. A false positive rate counts erroneous flags among genuinely negative cases. Equal overall accuracy can hide very different burdens across populations.",
      "Chọn mẫu số theo nhóm phải chịu hậu quả. Tỷ lệ dương tính giả đếm trường hợp bị gắn cờ nhầm trong nhóm thực sự âm tính. Độ chính xác chung bằng nhau có thể che gánh nặng khác nhau giữa các nhóm.",
    ],
    scenario: [
      "A fraud detector flags 9 of 900 legitimate claims in A and 5 of 100 legitimate claims in B. A flag delays payment.",
      "Bộ phát hiện gian lận gắn cờ 9 trong 900 hồ sơ hợp lệ ở A và 5 trong 100 ở B. Hồ sơ bị gắn cờ sẽ chậm nhận tiền.",
    ],
    questions: [
      {
        prompt: [
          "Which group has the higher false positive rate?",
          "Nhóm nào có tỷ lệ dương tính giả cao hơn?",
        ],
        choices: [
          ["A because 9 exceeds 5", "A vì 9 lớn hơn 5"],
          ["Both at 1.4%", "Cả hai đều 1,4%"],
          ["B at 5%", "B với 5%"],
        ],
        correctIndex: 2,
        explanation: [
          "A has 9/900 = 1%. B has 5/100 = 5%. The pooled 14/1,000 masks the difference.",
          "A có 9/900 = 1%. B có 5/100 = 5%. Tỷ lệ gộp 14/1.000 che sự khác biệt.",
        ],
      },
      {
        prompt: [
          "What defensible conclusion follows from these counts alone?",
          "Chỉ từ các số này có thể kết luận gì?",
        ],
        choices: [
          [
            "Intentional discrimination is proven",
            "Đã chứng minh phân biệt đối xử có chủ ý",
          ],
          [
            "Investigate the disparity, its causes and delay costs",
            "Cần điều tra chênh lệch, nguyên nhân và chi phí chậm trả",
          ],
          [
            "Removing group labels guarantees equal outcomes",
            "Xóa nhãn nhóm bảo đảm kết quả ngang nhau",
          ],
        ],
        correctIndex: 1,
        explanation: [
          "The data identify a disparity in this sample. They do not establish intent, causal mechanism or the absence of proxy variables.",
          "Dữ liệu cho thấy chênh lệch trong mẫu. Chưa thể kết luận ý định, cơ chế nhân quả hay không có biến đại diện.",
        ],
      },
    ],
  },
  "14.2": {
    sections: [
      {
        fragment: "id391",
        title: "Responsibility and Accountability",
      },
      {
        fragment: "id392",
        title: "Feedback Loops",
      },
    ],
    note: [
      "A decision changes which outcomes become observable. Retraining on those observations can reinforce earlier exclusions. Track missing outcomes and give people a route to challenge errors.",
      "Quyết định làm thay đổi kết quả nào được quan sát. Huấn luyện lại trên tập này có thể củng cố loại trừ cũ. Theo dõi kết quả bị thiếu và tạo cơ chế khiếu nại.",
    ],
    scenario: [
      "A hiring model interviews only its top 10%. Later job performance is measured only for hired applicants. The team retrains on those ratings.",
      "Mô hình tuyển dụng chỉ mời phỏng vấn 10% đứng đầu. Chỉ người được tuyển có đánh giá công việc. Nhóm dùng đánh giá đó huấn luyện lại.",
    ],
    questions: [
      {
        prompt: [
          "What limits evaluation of rejected applicants?",
          "Điều gì hạn chế đánh giá người bị loại?",
        ],
        choices: [
          [
            "Their potential performance is unobserved",
            "Không quan sát được hiệu quả nếu họ được tuyển",
          ],
          [
            "Their performance is known to be poor",
            "Đã biết chắc họ làm việc kém",
          ],
          [
            "More epochs reveal their true labels",
            "Huấn luyện thêm sẽ lộ nhãn thật",
          ],
        ],
        correctIndex: 0,
        explanation: [
          "The model influences who receives a label. Repeating training cannot recover unobserved outcomes.",
          "Mô hình ảnh hưởng ai được gắn nhãn. Lặp huấn luyện không khôi phục được kết quả chưa quan sát.",
        ],
      },
      {
        prompt: [
          "Which intervention directly adds accountability for mistaken rejections?",
          "Biện pháp nào trực tiếp tăng trách nhiệm khi loại nhầm?",
        ],
        choices: [
          [
            "Document reasons and allow empowered independent review",
            "Ghi căn cứ và cho phép xét lại độc lập có quyền sửa quyết định",
          ],
          [
            "Automatically reject appeals using the same score",
            "Dùng cùng điểm tự động bác khiếu nại",
          ],
          [
            "Publish only accuracy among hires",
            "Chỉ công bố độ chính xác ở người đã tuyển",
          ],
        ],
        correctIndex: 0,
        explanation: [
          "A reviewer needs evidence and authority to change an outcome. Aggregate accuracy does not remedy an individual error.",
          "Người xét lại cần bằng chứng và quyền thay đổi kết quả. Độ chính xác tổng không khắc phục sai sót cá nhân.",
        ],
      },
    ],
  },
  "14.3": {
    sections: [
      {
        fragment: "id393",
        title: "Privacy and Tracking",
      },
      {
        fragment: "id394",
        title: "Surveillance",
      },
      {
        fragment: "id395",
        title: "Consent and Freedom of Choice",
      },
      {
        fragment: "id460",
        title: "Privacy and Use of Data",
      },
    ],
    note: [
      "Evaluate the combined dataset, the purpose of each use and the cost of declining. Removing names leaves patterns that can be linked to other observations. Optional analytics should have separate controls.",
      "Đánh giá dữ liệu sau khi kết hợp, mục đích từng lần sử dụng và cái giá khi từ chối. Xóa tên vẫn để lại mẫu có thể liên kết. Phân tích tùy chọn cần có kiểm soát riêng.",
    ],
    scenario: [
      "A transit app replaces names with stable IDs but stores precise nightly stops. Users must accept advertising tracking to read a public timetable.",
      "Ứng dụng giao thông thay tên bằng ID cố định nhưng lưu điểm dừng chính xác mỗi tối. Người dùng phải đồng ý theo dõi quảng cáo mới xem được lịch công cộng.",
    ],
    questions: [
      {
        prompt: [
          "Why can the traces still identify people?",
          "Vì sao hành trình vẫn có thể nhận diện người?",
        ],
        choices: [
          [
            "Repeated stops can link to home locations",
            "Điểm dừng lặp lại có thể liên kết nơi ở",
          ],
          ["Stable IDs erase time patterns", "ID cố định xóa mẫu thời gian"],
          ["Removing names prevents linkage", "Bỏ tên ngăn mọi liên kết"],
        ],
        correctIndex: 0,
        explanation: [
          "A recurring place and time can connect a pseudonym to auxiliary records. Reidentification risk depends on context.",
          "Địa điểm và giờ lặp có thể nối định danh giả với hồ sơ khác. Rủi ro tái nhận diện phụ thuộc bối cảnh.",
        ],
      },
      {
        prompt: [
          "Which redesign gives meaningful choice for this task?",
          "Thiết kế nào tạo lựa chọn thực chất?",
        ],
        choices: [
          [
            "Keep access conditional but lengthen the notice",
            "Vẫn bắt buộc nhưng kéo dài thông báo",
          ],
          [
            "Rotate IDs while retaining complete linked history",
            "Đổi ID nhưng vẫn giữ đủ lịch sử liên kết",
          ],
          [
            "Offer timetables without tracking and separate optional consent",
            "Cho xem lịch không cần theo dõi và xin đồng ý riêng cho tùy chọn",
          ],
        ],
        correctIndex: 2,
        explanation: [
          "The timetable does not need advertising data. Making refusal possible without losing access changes the actual choice.",
          "Lịch xe không cần dữ liệu quảng cáo. Có thể từ chối mà vẫn xem được lịch mới thay đổi lựa chọn thực tế.",
        ],
      },
    ],
  },
  "14.4": {
    sections: [
      {
        fragment: "id396",
        title: "Data as Assets and Power",
      },
      {
        fragment: "id397",
        title: "Remembering the Industrial Revolution",
      },
      {
        fragment: "sec_future_legislation",
        title: "Legislation and Self-Regulation",
      },
    ],
    note: [
      "Use the industrial analogy to ask who gains from efficiency and who absorbs hidden costs. A voluntary promise, independent evaluation and an enforceable remedy each provide different degrees of control.",
      "Dùng phép so với thời công nghiệp hóa để hỏi ai hưởng lợi từ hiệu suất và ai gánh chi phí ẩn. Cam kết tự nguyện, đánh giá độc lập và biện pháp khắc phục có thể cưỡng chế trao mức kiểm soát khác nhau.",
    ],
    scenario: [
      "Automation saves an agency 500 staff-hours per month. Each of 200 affected residents spends four extra hours correcting records. The agency reports only internal savings.",
      "Tự động hóa tiết kiệm 500 giờ công mỗi tháng. Mỗi người trong 200 cư dân bị ảnh hưởng mất thêm bốn giờ sửa hồ sơ. Cơ quan chỉ báo cáo phần tiết kiệm nội bộ.",
    ],
    questions: [
      {
        prompt: [
          "Counting hours equally and ignoring other effects, what is the net change in time spent?",
          "Nếu tính các giờ ngang nhau và bỏ qua tác động khác, tổng thời gian thay đổi thế nào?",
        ],
        choices: [
          ["500 fewer hours", "Giảm 500 giờ"],
          ["300 more hours", "Tăng 300 giờ"],
          ["800 fewer hours", "Giảm 800 giờ"],
        ],
        correctIndex: 1,
        explanation: [
          "Residents spend 800 additional hours. Subtract 500 saved internally to get 300 extra hours. Equal weighting is an explicit simplifying assumption.",
          "Cư dân mất thêm 800 giờ. Trừ 500 giờ tiết kiệm nội bộ còn tăng 300 giờ. Coi mọi giờ ngang nhau là giả định đơn giản hóa.",
        ],
      },
      {
        prompt: [
          "Which measure makes the transferred burden visible and contestable?",
          "Cách nào giúp thấy gánh nặng chuyển sang người dân và tạo cơ sở phản biện?",
        ],
        choices: [
          ["Report agency throughput alone", "Chỉ báo cáo năng suất cơ quan"],
          [
            "Set an internal savings target only",
            "Chỉ đặt mục tiêu tiết kiệm nội bộ",
          ],
          [
            "Independent reporting of correction times and enforceable appeal deadlines",
            "Báo cáo độc lập thời gian sửa và quy định thời hạn bắt buộc xử lý khiếu nại",
          ],
        ],
        correctIndex: 2,
        explanation: [
          "Measuring both sides reveals the transfer. A reviewable deadline gives affected people leverage beyond a voluntary target.",
          "Đo cả hai phía cho thấy chi phí chuyển dịch. Thời hạn giải quyết có thể kiểm tra giúp người bị ảnh hưởng có cơ sở yêu cầu thực hiện.",
        ],
      },
    ],
  },
};

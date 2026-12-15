import type {
  BookChapter,
  Lesson,
  Flashcard,
  QuizQuestion,
  LabScenario,
} from "./chapter1";

export const BOOK_CHAPTERS_VI: BookChapter[] = [
  {
    number: 1,
    part: "Part I: Foundations of Data Systems",
    title: "Đánh đổi trong Kiến trúc Hệ thống Dữ liệu",
    subtitle: "OLTP vs OLAP, System of Record, Cloud vs Self-Host, Phân tán & Pháp lý",
    available: true,
  },
  {
    number: 2,
    part: "Part I: Foundations of Data Systems",
    title: "Định nghĩa Yêu cầu Phi chức năng",
    subtitle: "Độ tin cậy, Khả năng mở rộng, Dễ bảo trì & Độ trễ p95/p99",
    available: false,
  },
  {
    number: 3,
    part: "Part I: Foundations of Data Systems",
    title: "Mô hình Dữ liệu & Ngôn ngữ Truy vấn",
    subtitle: "Quan hệ (SQL), Tài liệu (Document), Đồ thị (Graph)",
    available: false,
  },
  {
    number: 4,
    part: "Part I: Foundations of Data Systems",
    title: "Lưu trữ và Truy xuất (Storage & Retrieval)",
    subtitle: "LSM-Tree, B-Tree, Lưu trữ theo cột & Nén dữ liệu",
    available: false,
  },
  {
    number: 5,
    part: "Part I: Foundations of Data Systems",
    title: "Mã hóa và Tiến hóa Schema",
    subtitle: "JSON, Protobuf, Avro & Tương thích ngược/xuôi",
    available: false,
  },
  {
    number: 6,
    part: "Part II: Distributed Data",
    title: "Sao chép Dữ liệu (Replication)",
    subtitle: "Leader-Follower, Multi-Leader & Leaderless",
    available: false,
  },
  {
    number: 7,
    part: "Part II: Distributed Data",
    title: "Phân mảnh Dữ liệu (Sharding)",
    subtitle: "Key-Range, Hash Sharding & Cân bằng lại (Rebalancing)",
    available: false,
  },
  {
    number: 8,
    part: "Part II: Distributed Data",
    title: "Giao dịch (Transactions)",
    subtitle: "ACID, Các mức cô lập yếu & Serializability",
    available: false,
  },
  {
    number: 9,
    part: "Part II: Distributed Data",
    title: "Rắc rối với Hệ thống Phân tán",
    subtitle: "Lỗi mạng, Lệch đồng hồ & Lỗi bán phần",
    available: false,
  },
  {
    number: 10,
    part: "Part II: Distributed Data",
    title: "Tính nhất quán và Đồng thuận (Consensus)",
    subtitle: "Linearizability, Total Order Broadcast & Raft",
    available: false,
  },
  {
    number: 11,
    part: "Part III: Derived Data",
    title: "Xử lý theo Lô (Batch Processing)",
    subtitle: "Triết lý Unix, Spark, Dataflows & Lakehouse",
    available: false,
  },
  {
    number: 12,
    part: "Part III: Derived Data",
    title: "Xử lý Luồng (Stream Processing)",
    subtitle: "Event Log, Kafka, CDC & Stateful Streams",
    available: false,
  },
  {
    number: 13,
    part: "Part III: Derived Data",
    title: "Triết lý của Hệ thống Streaming",
    subtitle: "Tách rời Database & Độ đúng đắn đầu-cuối",
    available: false,
  },
  {
    number: 14,
    part: "Part III: Derived Data",
    title: "Làm Điều Đúng Đắn (Đạo đức Dữ liệu)",
    subtitle: "Quyền riêng tư, Đạo đức & Trách nhiệm xã hội",
    available: false,
  },
];

export const CHAPTER_1_LESSONS_VI: Lesson[] = [
  {
    id: "thinking-in-tradeoffs",
    number: "1.1",
    shortTitle: "Tư duy Đánh đổi",
    title: "Không có Database hoàn hảo — Chỉ có sự Đánh đổi (Trade-Offs)",
    readTime: "4 phút",
    accent: "blue",
    oneLineTakeaway:
      "Phần mềm hiện đại thường nghẽn ở DỮ LIỆU chứ không phải CPU — kiến trúc giỏi là chọn đúng sự đánh đổi phù hợp với bài toán của bạn, không phải đi tìm công cụ 'tốt nhất mọi mặt'.",
    tldr: [
      "Ứng dụng nặng về dữ liệu (data-intensive) gặp khó ở khối lượng dữ liệu, độ phức tạp và tốc độ thay đổi — chứ không phải tính toán toán học nặng CPU.",
      "Bạn hiếm khi tự viết database từ đầu; thay vào đó bạn ghép nhiều 'khối lego' (Database, Cache, Search Index, Message Queue, Batch/Stream) thành một hệ thống riêng.",
      "Frontend (giao diện người dùng chạm vào) và Backend (API, logic nghiệp vụ, kho dữ liệu) ngày càng gắn chặt — app mượt cần thiết kế luồng dữ liệu xuyên suốt cả hai.",
      "Mọi lợi ích đều có cái giá: muốn đọc nhanh hơn, scale lớn hơn hay linh hoạt hơn thường sẽ phải trả giá bằng độ phức tạp vận hành hoặc độ trễ đồng bộ.",
    ],
    everydayAnalogy: {
      title: "Vận hành một quán phở đông khách giờ trưa",
      emoji: "🍜",
      story:
        "Thử tưởng tượng nấu 200 bát phở chỉ bằng DUY NHẤT 1 cái nồi — chắc chắn thất bại! Một quán ăn chuyên nghiệp luôn chia nhỏ công cụ chuyên dụng: tủ đông để trữ nguyên liệu lâu dài, quầy sơ chế ngay cạnh bếp để gắp thịt trong 1 giây, bảng thực đơn để tra món nhanh, và thanh kẹp giấy order để phục vụ không phải đứng chờ bếp nấu xong mới quay ra bàn khác.",
      mappings: [
        { realWorld: "Phòng ăn & nhân viên phục vụ", architecture: "Frontend (Web / Mobile App)" },
        { realWorld: "Kho đông & sổ thu chi", architecture: "Database (lưu trữ bền vững)" },
        { realWorld: "Quầy sơ chế ngay tầm tay", architecture: "Cache (Redis — đọc siêu nhanh 1ms)" },
        { realWorld: "Menu phân mục dễ tra cứu", architecture: "Search Index (Elasticsearch)" },
        { realWorld: "Thanh kẹp phiếu order", architecture: "Message Queue / Stream (Kafka)" },
      ],
    },
    coreConcepts: [
      {
        name: "Data-Intensive vs Compute-Intensive",
        tag: "Tư duy cốt lõi",
        summary:
          "App nặng tính toán (compute-intensive) bị giới hạn bởi tốc độ CPU (VD: render phim 3D, mô phỏng thời tiết). App nặng dữ liệu (data-intensive) bị giới hạn bởi việc lưu, di chuyển, tìm kiếm và giữ dữ liệu không bị sai lệch.",
        concreteExample:
          "Shopee, Grab hay Facebook hiếm khi giải phương trình vi phân — bài toán khó nhất của họ là xử lý hàng triệu lượt đọc/ghi mỗi giây mà không làm mất đơn hay hiện sai giá.",
      },
      {
        name: "Lập trình viên giờ là Kiến trúc sư Hệ thống Dữ liệu",
        tag: "Ý tưởng lớn",
        summary:
          "Ngay khi bạn nối PostgreSQL + Redis + Elasticsearch + Kafka bằng code backend của mình, CHÍNH BẠN đã tạo ra một hệ thống dữ liệu phân tán ghép — và bạn phải chịu trách nhiệm xử lý mọi lỗi đồng bộ giữa chúng.",
        concreteExample:
          "Khi user đổi ảnh đại diện, backend phải lưu ảnh lên S3, cập nhật URL trong Postgres, xóa cache cũ ở Redis/CDN và cập nhật lại index tìm kiếm.",
      },
      {
        name: "Thuật ngữ Frontend và Backend",
        tag: "DDIA v2",
        summary:
          "Frontend chạy trên thiết bị người dùng (trình duyệt, điện thoại), ưu tiên phản hồi mượt. Backend chạy trên server bạn kiểm soát, chịu trách nhiệm bảo mật, luật nghiệp vụ và dữ liệu dùng chung.",
        concreteExample:
          "Các app dùng được khi mất mạng như Notion hay Figma lưu sẵn bản sao cục bộ ở frontend rồi đồng bộ (sync) lên backend — ranh giới giữa hai bên ngày càng mờ đi.",
      },
    ],
    realWorldCase: {
      companyContext: "Một startup giao đồ ăn đang tăng trưởng nhanh",
      badChoice:
        "Bắt duy nhất 1 database SQL gánh hết mọi thứ: chốt đơn live, tìm kiếm tên quán gõ sai chính tả, lưu tọa độ GPS tài xế mỗi giây, VÀ chạy báo cáo doanh thu cuối tháng.",
      goodChoice:
        "Kết hợp đúng công cụ: Postgres cho đơn hàng, Redis cho vị trí tài xế tức thời, Search Index cho tìm quán ăn, và Kho dữ liệu (Warehouse) riêng cho kế toán.",
      whyItWorks:
        "Mỗi công cụ làm đúng việc nó sinh ra để làm — một câu query tìm kiếm hay báo cáo nặng sẽ không bao giờ làm treo tính năng đặt cơm giờ cao điểm.",
    },
    mustRemember: [
      "Câu trích dẫn mở đầu DDIA v2 (Thomas Sowell): 'Không có giải pháp hoàn hảo; chỉ có những sự đánh đổi.'",
      "Không có 1 database nào giỏi cùng lúc cả giao dịch nhanh, tìm kiếm mờ, cache 1ms và phân tích hàng tỷ dòng.",
      "Càng ghép nhiều kho dữ liệu chuyên dụng, code ứng dụng càng phải lo bài toán giữ chúng đồng bộ với nhau.",
    ],
    commonPitfall: {
      title: "Kiến trúc 'làm đẹp CV' (Over-Engineering quá sớm)",
      explanation:
        "Mới có 50 người dùng mà đã kéo vào Kafka, Redis, Elasticsearch và 12 microservices chỉ khiến team kiệt sức vì sửa lỗi hạ tầng. Hãy bắt đầu đơn giản — chỉ thêm công cụ chuyên dụng khi thực sự thấy điểm nghẽn!",
    },
    diagramId: "building-blocks",
  },
  {
    id: "oltp-vs-olap",
    number: "1.2",
    shortTitle: "OLTP vs OLAP",
    title: "Hệ thống Vận hành (OLTP) vs Phân tích (OLAP)",
    readTime: "6 phút",
    accent: "green",
    oneLineTakeaway:
      "Tuyệt đối đừng chạy báo cáo thống kê khổng lồ trên database phục vụ khách hàng thật — OLTP và OLAP cần cách tổ chức lưu trữ trái ngược hoàn toàn nhau.",
    tldr: [
      "OLTP (Vận hành) phục vụ người dùng trực tiếp: hàng triệu lượt đọc/ghi nhỏ xíu theo ID/khóa, cần phản hồi trong vài mili-giây.",
      "OLAP (Phân tích) phục vụ chuyên viên dữ liệu & lãnh đạo: quét hàng triệu dòng trên vài cột để tính tổng, trung bình, xu hướng kinh doanh.",
      "Dữ liệu chảy từ OLTP → OLAP qua các đường ống ETL/ELT vào Data Warehouse, Data Lake, hoặc mô hình mới nhất là Lakehouse.",
      "Lưu trữ theo dòng (Row-oriented) thắng ở OLTP; lưu trữ theo cột (Column-oriented) thắng áp đảo ở OLAP.",
    ],
    everydayAnalogy: {
      title: "Máy tính tiền siêu thị vs Phòng Tài chính Tổng công ty",
      emoji: "🛒",
      story:
        "Ở quầy thu ngân siêu thị, nhân viên quét mã vạch và cần hiện giá trong 0.1 giây để dòng khách không bị ùn tắc (OLTP). Trong khi đó, sếp ở trụ sở chính muốn hỏi 'Loại dầu gội nào bán chạy nhất vào những ngày mưa ở miền Bắc suốt 3 năm qua?' (OLAP). Nếu sếp khóa máy thu ngân để cộng dồn 3 năm hóa đơn, cả siêu thị sẽ bỏ giỏ đi về!",
      mappings: [
        { realWorld: "Máy quét mã vạch tại quầy", architecture: "Database OLTP (Postgres, MySQL, DynamoDB)" },
        { realWorld: "Gửi bản sao hóa đơn về trụ sở mỗi đêm", architecture: "Đường ống ETL / ELT (Airbyte, dbt)" },
        { realWorld: "Tủ hồ sơ tài chính ngăn nắp ở trụ sở", architecture: "Data Warehouse (BigQuery, Snowflake)" },
        { realWorld: "Kho khổng lồ chứa mọi thùng hàng thô", architecture: "Data Lake (S3 / GCS + file Parquet)" },
      ],
    },
    coreConcepts: [
      {
        name: "OLTP — Xử lý Giao dịch Trực tuyến",
        tag: "Khách hàng thật",
        summary:
          "Xử lý hoạt động hằng ngày: đặt hàng, chuyển tiền, nhắn tin. Mỗi query chỉ chạm vào vài dòng nhờ Index, yêu cầu độ trễ siêu thấp và tính đúng đắn cao.",
        concreteExample:
          "SELECT * FROM orders WHERE order_id = 98213; — lấy đúng 1 đơn hàng trong 2ms nhờ B-tree index.",
      },
      {
        name: "OLAP — Xử lý Phân tích Trực tuyến",
        tag: "Bức tranh lớn",
        summary:
          "Trả lời các câu hỏi chiến lược bằng cách gom nhóm dữ liệu lịch sử khổng lồ. Query quét hàng chục triệu dòng nhưng thường chỉ cần đọc 3–4 cột trong tổng số 100 cột.",
        concreteExample:
          "SELECT region, SUM(total_usd) FROM orders WHERE year = 2026 GROUP BY region; — quét 50 triệu dòng trong 1.5 giây nhờ lưu trữ theo cột.",
      },
      {
        name: "Data Warehouse → Data Lake → Lakehouse",
        tag: "Tiến hóa trong DDIA v2",
        summary:
          "Data Warehouse lưu bảng SQL sạch, chuẩn nhưng đắt và cứng nhắc. Data Lake đổ thẳng file thô (Parquet, JSON, ảnh) lên kho object storage (S3/GCS) siêu rẻ cho ML & phân tích. Lakehouse (Apache Iceberg, Delta Lake) gắn thêm giao dịch ACID ngay trên file Data Lake giá rẻ!",
        concreteExample:
          "Một công ty bán lẻ đổ toàn bộ clickstream thô vào S3 (Data Lake), quản lý bảng bằng Apache Iceberg (Lakehouse), rồi để BigQuery/Snowflake truy vấn báo cáo doanh thu.",
      },
    ],
    comparison: {
      title: "So sánh nhanh OLTP vs OLAP",
      headers: ["Tiêu chí", "OLTP (Vận hành)", "OLAP (Phân tích)"],
      rows: [
        {
          dimension: "Người dùng chính",
          left: "Khách hàng cuối & ứng dụng live",
          right: "Data Analyst, Sếp, hệ thống AI/ML",
        },
        {
          dimension: "Kiểu đọc dữ liệu",
          left: "Lấy vài dòng theo khóa chính (ID)",
          right: "Tổng hợp (SUM, AVG) trên hàng triệu/tỷ dòng",
        },
        {
          dimension: "Kiểu ghi dữ liệu",
          left: "Ghi lẻ tẻ liên tục, độ trễ thấp",
          right: "Nạp theo lô lớn (ETL) hoặc luồng sự kiện",
        },
        {
          dimension: "Điểm nghẽn chính",
          left: "Tìm kiếm đĩa, đồng thời & khóa (lock)",
          right: "Băng thông đọc đĩa/mạng & tốc độ quét",
        },
        {
          dimension: "Cách lưu trên đĩa",
          left: "Theo dòng (Row-oriented — lấy trọn 1 đơn nhanh)",
          right: "Theo cột (Column-oriented — cộng 1 cột siêu nhanh & nén cực tốt)",
        },
        {
          dimension: "Công cụ tiêu biểu",
          left: "PostgreSQL, MySQL, Spanner, DynamoDB",
          right: "BigQuery, Snowflake, ClickHouse, DuckDB",
        },
      ],
    },
    realWorldCase: {
      companyContext: "Sàn thương mại điện tử vào ngày sale 11/11",
      badChoice:
        "Đội Marketing cắm thẳng công cụ BI (Metabase) vào database Postgres đang chạy thật và bấm chạy báo cáo giữ chân khách hàng suốt 12 tháng.",
      goodChoice:
        "Đẩy bản sao dữ liệu từ Postgres sang BigQuery/Snowflake (hoặc Iceberg) và bắt buộc toàn bộ dashboard báo cáo chỉ chạy trên hệ thống OLAP.",
      whyItWorks:
        "Quét toàn bảng (full-table scan) ăn sạch CPU, RAM và I/O ổ cứng. Tách riêng OLAP bảo vệ tốc độ thanh toán cho khách, đồng thời giúp báo cáo chạy nhanh gấp 100 lần.",
    },
    mustRemember: [
      "OLTP = nhanh, nhỏ, phục vụ khách đang bấm app. OLAP = quét lớn, nhìn lịch sử, phục vụ ra quyết định kinh doanh.",
      "Lý do Data Lake bùng nổ: Object Storage (S3/GCS) siêu rẻ và chứa được dữ liệu phi cấu trúc (log, ảnh, dữ liệu AI) mà Warehouse truyền thống bó tay.",
      "Lakehouse (Iceberg / Delta Lake) là cầu nối hiện đại của DDIA v2: giá rẻ như Data Lake + kỷ luật ACID như Data Warehouse.",
    ],
    commonPitfall: {
      title: "Dùng Read Replica làm Data Warehouse dài hạn",
      explanation:
        "Trỏ báo cáo vào bản sao đọc (Read Replica) của Postgres chỉ chữa cháy được lúc đầu. Vì bản chất vẫn là lưu trữ theo dòng (row-oriented), khi bảng lên tới 500 triệu dòng nó vẫn chạy cực chậm và thậm chí làm trễ đồng bộ replication.",
    },
    diagramId: "oltp-olap",
  },
  {
    id: "system-of-record-vs-derived",
    number: "1.3",
    shortTitle: "Dữ liệu Gốc vs Phái sinh",
    title: "System of Record (Dữ liệu gốc) và Derived Data (Dữ liệu phái sinh)",
    readTime: "5 phút",
    accent: "purple",
    oneLineTakeaway:
      "Luôn giữ DUY NHẤT MỘT System of Record làm nguồn chân lý, còn Cache, Search Index hay Bảng báo cáo chỉ là Dữ liệu phái sinh có thể dựng lại bất cứ lúc nào.",
    tldr: [
      "System of Record (Nguồn chân lý / Source of Truth) giữ phiên bản chính thức, duy nhất của dữ liệu — được chuẩn hóa gọn gàng để không tự mâu thuẫn.",
      "Derived Data (Dữ liệu phái sinh) là mọi bản sao được biến đổi để đọc nhanh hơn: Redis cache, Elasticsearch, Materialized View, bảng analytics, đặc trưng AI.",
      "Bài test vàng cực dễ nhớ: Nếu lỡ tay xóa sạch kho đó, bạn có dựng lại được từ kho khác không? Có = Derived Data. Không (mất vĩnh viễn!) = System of Record.",
      "Giữ dữ liệu phái sinh luôn khớp khi dữ liệu gốc thay đổi là bài toán rất khó (tránh dual-write bằng tay; hãy dùng log thay đổi / CDC).",
    ],
    everydayAnalogy: {
      title: "Cục Quản lý Xuất nhập cảnh vs Ảnh chụp Hộ chiếu trong điện thoại",
      emoji: "🛂",
      story:
        "Hồ sơ gốc ở Cục Xuất nhập cảnh là System of Record chứng minh tên tuổi, quốc tịch của bạn. Ảnh chụp hộ chiếu lưu trong điện thoại, hồ sơ thành viên hãng bay, hay thông tin khách sạn đều là Dữ liệu phái sinh (Derived Data). Chúng cực tiện để mở ra xem nhanh, mất điện thoại vẫn chụp lại được từ hộ chiếu thật — nhưng nếu bạn đi đổi tên hợp pháp, các bản sao kia sẽ bị cũ tạm thời cho tới khi được cập nhật!",
      mappings: [
        { realWorld: "Hồ sơ gốc tại cơ quan nhà nước", architecture: "System of Record (DB chính / Event Log)" },
        { realWorld: "Ảnh chụp hộ chiếu trong điện thoại", architecture: "Cache (Redis / CDN)" },
        { realWorld: "Danh bạ khách hàng của hãng bay", architecture: "Search Index / Bản đọc Denormalized" },
        { realWorld: "Báo hãng bay cập nhật tên mới", architecture: "Change Data Capture (CDC) / Lan truyền thay đổi" },
      ],
    },
    coreConcepts: [
      {
        name: "System of Record (Nguồn chân lý)",
        tag: "Bản gốc tối thượng",
        summary:
          "Nơi duy nhất dữ liệu mới đi vào đầu tiên và là trọng tài cuối cùng khi có mâu thuẫn. Ưu tiên tuyệt đối cho độ bền vững, toàn vẹn dữ liệu và quy tắc schema chặt chẽ.",
        concreteExample:
          "Bảng sổ cái số dư ngân hàng trong PostgreSQL hoặc Spanner — mọi lệnh nạp/rút đều được ghi nhận với đảm bảo ACID nghiêm ngặt.",
      },
      {
        name: "Derived Data Systems (Hệ thống phái sinh)",
        tag: "Tối ưu cho Đọc",
        summary:
          "Các bản sao dư thừa được định hình lại cho đúng 1 mục đích đọc: đọc key-value 1ms (Cache), tìm kiếm chịu lỗi chính tả (Elasticsearch), hay tính tổng doanh thu sẵn (Materialized Views).",
        concreteExample:
          "Giá một chiếc áo lưu gốc ở Postgres (SoR), được cache ở Redis để load trang trong 1ms, đánh index ở Algolia để tìm kiếm tức thì, và tổng hợp ở Snowflake cho tài chính.",
      },
      {
        name: "Cái bẫy đồng bộ (Dual Writes vs CDC)",
        tag: "Đánh đổi sống còn",
        summary:
          "Nếu code API tự ghi vào Postgres XONG tự gọi tiếp API ghi vào Elasticsearch ('dual writes'), chỉ cần server sập giữa chừng hoặc 2 yêu cầu chạy song song đến lệch thứ tự là hai bên sẽ vênh nhau vĩnh viễn!",
        concreteExample:
          "Thay vì dual writes, dùng Change Data Capture (như Debezium đọc WAL log của Postgres đẩy vào Kafka) để mọi hệ thống phái sinh nhận thay đổi theo ĐÚNG một thứ tự duy nhất.",
      },
    ],
    comparison: {
      title: "So sánh System of Record vs Derived Data",
      headers: ["Đặc điểm", "System of Record (Gốc)", "Derived Data (Phái sinh)"],
      rows: [
        {
          dimension: "Vai trò",
          left: "Nguồn chân lý chính thức duy nhất",
          right: "Bản sao tối ưu hóa cho đọc / tìm kiếm",
        },
        {
          dimension: "Nếu bị xóa sạch",
          left: "Thảm họa — mất dữ liệu vĩnh viễn",
          right: "Gián đoạn tạm thời, nhưng dựng lại được 100%",
        },
        {
          dimension: "Chuẩn hóa dữ liệu",
          left: "Chuẩn hóa (Normalized — tránh tự mâu thuẫn)",
          right: "Phi chuẩn hóa (Denormalized — gộp sẵn cho nhanh)",
        },
        {
          dimension: "Tính nhất quán",
          left: "Nhất quán mạnh (Strongly consistent)",
          right: "Thường nhất quán cuối cùng (trễ nhẹ)",
        },
        {
          dimension: "Ví dụ thực tế",
          left: "Primary SQL DB, sổ cái event bất biến",
          right: "Redis cache, Elasticsearch, BigQuery, ML features",
        },
      ],
    },
    realWorldCase: {
      companyContext: "Sàn mua bán vé ca nhạc trực tuyến",
      badChoice:
        "Cho phép người bán sửa giá vé trực tiếp trong Elasticsearch hoặc viết code API bắn song song cả Postgres và Redis không kiểm soát thứ tự.",
      goodChoice:
        "Mọi thao tác sửa giá bắt buộc commit vào Postgres (System of Record), sau đó bắn luồng log có thứ tự (CDC) cập nhật Redis và Elasticsearch.",
      whyItWorks:
        "Không bao giờ có chuyện web hiện giá 500k nhưng lúc thanh toán ra 800k vĩnh viễn — và nếu Elasticsearch bị lỗi index, chỉ cần chạy lại từ Postgres là sạch bong.",
    },
    mustRemember: [
      "Với mọi kho dữ liệu trong hệ thống, hãy luôn hỏi: 'Đây là System of Record hay Derived Data?' Đừng bao giờ nhập nhằng!",
      "Dữ liệu phái sinh giúp bạn đổi lấy tốc độ đọc thần tốc và tìm kiếm linh hoạt, đánh đổi bằng dung lượng trùng lặp và độ trễ đồng bộ (eventual consistency).",
      "Dual-write từ code ứng dụng là nguồn gốc nổi tiếng của lỗi sai lệch dữ liệu âm thầm — hãy ưu tiên một nguồn gốc đẩy thay đổi qua log có thứ tự (CDC).",
    ],
    commonPitfall: {
      title: "Chân lý bị 'chia đôi não' (Split-Brain Truth)",
      explanation:
        "Khi Team A lưu cài đặt user vào MongoDB còn Team B lại sửa thẳng cờ trạng thái user trong Redis mà không ghi về bản gốc, dần dần chẳng ai biết dữ liệu nào mới là thật.",
    },
    diagramId: "sor-derived",
  },
  {
    id: "cloud-vs-self-hosting",
    number: "1.4",
    shortTitle: "Cloud vs Self-Hosting",
    title: "Dùng Cloud hay Tự vận hành (Self-Hosting) & Kiến trúc Cloud-Native",
    readTime: "6 phút",
    accent: "yellow",
    oneLineTakeaway:
      "Siêu năng lực thật sự của Cloud không chỉ là thuê máy ảo — mà là khả năng co giãn tức thì, giảm gánh nặng vận hành, và TÁCH RỜI LƯU TRỮ KHỎI TÍNH TOÁN (Separation of Storage & Compute).",
    tldr: [
      "Cloud cực mạnh về tốc độ ra mắt, tải lên xuống thất thường (elasticity), phủ sóng toàn cầu và giao hết việc nặng nhọc (vá lỗi, backup, failover) cho nhà cung cấp.",
      "Self-hosting (tự mua máy đặt datacenter) thắng về chi phí khi tải KHỔNG LỒ và ĐỀU ĐẶN 24/7 (tránh biên lợi nhuận Cloud & phí truyền mạng egress), hoặc khi cần kiểm soát phần cứng tuyệt đối.",
      "Kiến trúc Cloud-Native tách riêng Lưu trữ (Object Storage như S3/GCS siêu rẻ, siêu bền) khỏi Tính toán (Compute workers không trạng thái bật tắt trong vài giây, scale về 0 khi vắng khách).",
      "Dịch vụ Cloud xếp tầng (IaaS → Managed PaaS → Serverless SaaS): lên tầng càng cao càng nhàn Ops, nhưng càng dễ bị phụ thuộc nhà cung cấp (vendor lock-in).",
    ],
    everydayAnalogy: {
      title: "Đi Grab/Uber vs Tự mua xe hơi riêng",
      emoji: "🚗",
      story:
        "Nếu bạn chỉ thỉnh thoảng mới đi — hoặc thứ Ba cần xe máy luồn lách, thứ Bảy lại cần xe 7 chỗ chở cả nhà — thì gọi Grab (Cloud) quá tuyệt: co giãn tức thì, không lo thay nhớt rửa xe, đi bao nhiêu trả bấy nhiêu. Nhưng nếu ngày nào bạn cũng chạy đúng 200 km đều tăm tắp suốt 5 năm (tải lớn và ổn định), tự mua xe (Self-Hosting) sẽ rẻ hơn gấp nhiều lần!",
      mappings: [
        { realWorld: "Gọi Grab / Uber theo chuyến", architecture: "Serverless / Dịch vụ Cloud Managed" },
        { realWorld: "Thuê xe dài hạn theo năm", architecture: "Reserved Cloud Instances / IaaS" },
        { realWorld: "Tự mua xe & tự bảo dưỡng", architecture: "Self-Hosted Bare Metal / Colocation" },
        { realWorld: "Phụ phí giờ cao điểm trời mưa", architecture: "Phí Cloud Egress & Hóa đơn tăng đột biến" },
      ],
    },
    coreConcepts: [
      {
        name: "Tách rời Lưu trữ và Tính toán (Separation of Storage & Compute)",
        tag: "Ngôi sao của DDIA v2",
        summary:
          "Database kiểu cũ gắn cứng CPU và ổ đĩa trên cùng một máy chủ — cần thêm ổ đĩa phải mua kèm CPU bỏ không (và ngược lại). Hệ thống Cloud-Native lưu dữ liệu trên Object Storage (S3/GCS) rồi bật/tắt bao nhiêu máy tính toán tùy thích!",
        concreteExample:
          "Snowflake, BigQuery, Neon Postgres hay AWS Aurora cho phép bạn trữ 50 TB giá siêu rẻ, đồng thời tự co Compute từ 0 máy lúc 3 giờ sáng lên 64 máy sáng thứ Hai.",
      },
      {
        name: "Phân tầng Dịch vụ Cloud (Layering)",
        tag: "Kiểm soát vs Tiện lợi",
        summary:
          "Từ hạ tầng thô (EC2, EBS) → dịch vụ quản lý sẵn (RDS, Cloud SQL, Managed Kafka) → Serverless hoàn toàn (DynamoDB, BigQuery, R2). Càng lên cao team càng rảnh tay làm sản phẩm.",
        concreteExample:
          "Một startup 3 kỹ sư không nên đốt 40% thời gian mỗi tuần để vá Linux và viết script failover Postgres khi RDS/Neon đã lo tự động hết.",
      },
      {
        name: "Rời Cloud (Cloud Repatriation) & Thực tế Chi phí",
        tag: "Tài chính hạ tầng",
        summary:
          "Hóa đơn Cloud tăng nhanh theo lưu lượng, phí quản lý và đặc biệt là phí băng thông ra ngoài (network egress). Các công ty có tải nền siêu lớn, cực ổn định đôi khi rút khỏi Cloud về máy chủ tự sở hữu để tiết kiệm hàng triệu đô.",
        concreteExample:
          "37signals (Basecamp) nổi tiếng vì tiết kiệm hàng triệu USD khi chuyển tải ổn định từ AWS về máy chủ riêng — nhưng các startup có traffic thất thường vẫn hưởng lợi lớn từ Cloud.",
      },
    ],
    comparison: {
      title: "So sánh Cloud Managed vs Tự vận hành (Self-Hosted)",
      headers: ["Yếu tố", "Cloud / Cloud-Native", "Self-Hosted / Bare Metal"],
      rows: [
        {
          dimension: "Chi phí ban đầu",
          left: "$0 đầu tư ban đầu — dùng tới đâu trả tới đó (OpEx)",
          right: "Tốn vốn mua phần cứng lớn ban đầu (CapEx)",
        },
        {
          dimension: "Traffic tăng vọt thất thường",
          left: "Tự động mở rộng & thu nhỏ trong vài giây",
          right: "Phải mua sẵn cho lúc cao điểm — lãng phí phần lớn thời gian",
        },
        {
          dimension: "Tải siêu lớn & đều 24/7",
          left: "Đắt đỏ về lâu dài + phí băng thông egress",
          right: "Chi phí trên mỗi đơn vị cực rẻ ở quy mô lớn",
        },
        {
          dimension: "Gánh nặng vận hành (Ops)",
          left: "Nhà cung cấp lo hỏng đĩa, backup, HA",
          right: "Team SRE của bạn phải tự trực thay từng ổ cứng hỏng",
        },
        {
          dimension: "Phụ thuộc nhà cung cấp",
          left: "Cao hơn (nhất là dịch vụ SaaS độc quyền)",
          right: "Thấp — làm chủ toàn bộ hạ tầng & mạng",
        },
      ],
    },
    realWorldCase: {
      companyContext: "Một app chỉnh ảnh AI đột biến lượng dùng gấp 20 lần vào cuối tuần",
      badChoice:
        "Mua đứt 50 máy chủ vật lý đặt datacenter để chịu tải tối thứ Bảy (để 90% máy ngồi chơi xơi nước từ thứ Hai đến thứ Sáu).",
      goodChoice:
        "Lưu ảnh trên S3/R2 (rẻ & siêu bền) và chạy các worker tính toán tự động co giãn trên Cloud — ngày thường thu nhỏ về gần 0.",
      whyItWorks:
        "Tách rời lưu trữ và tính toán giúp chi phí bám sát doanh thu thực tế, còn team kỹ sư nhỏ tập trung hoàn toàn vào tính năng sản phẩm.",
    },
    mustRemember: [
      "Tách rời Lưu trữ và Tính toán (Separation of Storage & Compute) là bước ngoặt kiến trúc lớn nhất của kỷ nguyên Cloud-Native trong DDIA v2.",
      "Cloud tối ưu cho tốc độ phát triển và sự co giãn; Self-hosting tối ưu cho đơn giá dài hạn khi tải khổng lồ và ổn định.",
      "Cẩn thận các chi phí ẩn của Cloud: phí truyền dữ liệu xuyên vùng / internet (egress) và quên tắt cluster compute chạy 24/7.",
    ],
    commonPitfall: {
      title: "Bê nguyên máy cũ lên Cloud (Lift-and-Shift) không đổi kiến trúc",
      explanation:
        "Chỉ mang nguyên con server database chạy 24/7 kiểu cũ lên thuê máy ảo Cloud sẽ nhận đủ hai cái dở: giá thuê Cloud đắt đỏ NHƯNG lại chẳng có tính co giãn tự động hay failover quản lý sẵn!",
    },
    diagramId: "cloud-separation",
  },
  {
    id: "distributed-vs-single-node",
    number: "1.5",
    shortTitle: "Phân tán vs 1 Máy",
    title: "Hệ thống Phân tán (Distributed) vs Một máy (Single-Node)",
    readTime: "6 phút",
    accent: "red",
    oneLineTakeaway:
      "ĐỪNG xây hệ thống phân tán chừng nào 1 máy chủ mạnh vẫn còn gánh được — phân tán kéo theo độ phức tạp khủng khiếp về lỗi mạng và lỗi bán phần.",
    tldr: [
      "Một máy chủ đơn thời nay là 'quái vật': hơn 100 lõi CPU, hàng Terabyte RAM và ổ NVMe siêu nhanh — dư sức gánh traffic lớn hơn hầu hết các app từng chạm tới.",
      "Chỉ có đúng 3 lý do chính đáng để phân tán: (1) Vượt quá sức chứa 1 máy, (2) Chịu lỗi / luôn online khi 1 máy hoặc datacenter sập, (3) Giảm độ trễ địa lý xuyên châu lục.",
      "Ác mộng của hệ phân tán là Lỗi bán phần (Partial Failure): gói tin bị trễ hoặc rớt, đồng hồ lệch nhau, một máy bị treo trong khi các máy khác vẫn chạy.",
      "Microservices bản chất là công cụ mở rộng TỔ CHỨC (cho đội ngũ đông kỹ sư deploy độc lập) — chứ KHÔNG phải phép màu giúp app chạy nhanh hơn!",
    ],
    everydayAnalogy: {
      title: "1 Bếp trưởng giỏi trong bếp xịn vs 10 Đầu bếp ở 3 tòa nhà khác nhau",
      emoji: "👨‍🍳",
      story:
        "Một bếp trưởng giỏi trong căn bếp rộng rãi, đủ đồ xịn (Single-Node / Scale-Up) chẳng bao giờ hiểu nhầm ý nhau: mắt nhìn thấy hết mọi nồi chảo tức thì. Giờ thử chia 1 món ăn cho 10 đầu bếp ngồi ở 3 tòa nhà khác nhau (Phân tán / Microservices): đúng là bạn nấu được cho cả sân vận động, NHƯNG giờ phải dùng bộ đàm (mạng), shipper chạy qua lại (RPC latency), và kế hoạch khẩn cấp khi Tòa B mất điện (chịu lỗi)!",
      mappings: [
        { realWorld: "Mua bếp công suất lớn & tủ lạnh to hơn", architecture: "Scale-Up (Nâng cấp 1 máy mạnh hơn)" },
        { realWorld: "Mở 10 chi nhánh bếp khắp thành phố", architecture: "Scale-Out / Sharding (Phân tán nhiều máy)" },
        { realWorld: "Bộ đàm bị rè / shipper kẹt xe", architecture: "Lỗi mạng (Network Partition) & Lỗi bán phần" },
        { realWorld: "Tách đội bếp nướng và đội làm bánh", architecture: "Microservices (Mở rộng quy mô đội ngũ)" },
      ],
    },
    coreConcepts: [
      {
        name: "Ưu tiên Scale-Up trước (Sức mạnh của 1 máy đơn)",
        tag: "Quy tắc thực dụng",
        summary:
          "Trên 1 máy đơn, gọi hàm chỉ tốn nano-giây, dùng chung RAM, giao dịch ACID cực kỳ đơn giản, và nếu máy sập thì mọi thứ dừng sạch sẽ rõ ràng. Nâng cấp phần cứng đi được rất xa!",
        concreteExample:
          "Stack Overflow từng phục vụ hàng trăm triệu lượt xem mỗi tháng chỉ trên vài máy chủ SQL Server cấu hình mạnh — cực đơn giản, siêu nhanh và cực dễ debug.",
      },
      {
        name: "3 Lý do Thật sự Phải Phân tán",
        tag: "Khi nào cần Scale-Out",
        summary:
          "(1) Dữ liệu/tải vượt quá chiếc máy mạnh nhất có thể mua. (2) Chịu lỗi (Fault Tolerance): app vẫn sống khi 1 server hoặc cả vùng AWS gặp sự cố. (3) Độ trễ địa lý: đặt bản sao ở Tokyo và Frankfurt để khách không phải chờ ánh sáng chạy vòng quanh trái đất.",
        concreteExample:
          "Ngay cả app SaaS nhỏ cũng nên có ít nhất 1 Primary + 1 Standby Replica ở 2 vùng khác nhau để chịu lỗi, dù sức 1 máy thừa sức gánh toàn bộ traffic.",
      },
      {
        name: "Microservices, Serverless & Siêu máy tính vs Cloud",
        tag: "Góc nhìn DDIA v2",
        summary:
          "Microservices giúp 200 kỹ sư ship code không giẫm chân nhau, nhưng phải đánh đổi lời gọi hàm nội bộ siêu nhanh bằng lời gọi mạng chập chờn. Ngoài ra, khác với Siêu máy tính (HPC — lỗi thì tạm dừng rồi chạy lại từ checkpoint), hệ dữ liệu Cloud chạy trên phần cứng phổ thông và PHẢI luôn hoạt động 24/7 dù máy hỏng liên tục.",
        concreteExample:
          "Tách một app startup 5 người thành 15 microservices biến lỗi sửa 1 dòng code thành cơn ác mộng deploy 4 dịch vụ và dò log phân tán.",
      },
    ],
    comparison: {
      title: "So sánh Một máy (Single-Node) vs Phân tán (Distributed)",
      headers: ["Khía cạnh", "Hệ thống 1 máy (Single-Node)", "Hệ thống Phân tán (Distributed)"],
      rows: [
        {
          dimension: "Kiểu lỗi xảy ra",
          left: "Lỗi toàn phần (sống hết hoặc chết hết — rõ ràng)",
          right: "Lỗi bán phần (nửa sống nửa chết — cực khó đoán)",
        },
        {
          dimension: "Giao dịch & Join bảng",
          left: "Nhanh, đơn giản, ACID cực kỳ vững chắc",
          right: "Phối hợp xuyên máy chậm hoặc phải chấp nhận eventual consistency",
        },
        {
          dimension: "Độ sẵn sàng (Uptime)",
          left: "Dễ gián đoạn nếu máy chủ khởi động lại / hỏng",
          right: "Sống sót ngay cả khi sập máy hoặc sập datacenter",
        },
        {
          dimension: "Độ trễ giao tiếp",
          left: "Nano-giây trong cùng bộ nhớ RAM",
          right: "Mili-giây qua mạng + độ trễ đuôi (tail latency)",
        },
        {
          dimension: "Gỡ lỗi (Debugging)",
          left: "1 file log, 1 đồng hồ, stack trace rõ ràng",
          right: "Cần distributed tracing, đồng hồ giữa các máy bị lệch",
        },
      ],
    },
    realWorldCase: {
      companyContext: "Startup B2B SaaS có 6 kỹ sư và 50 GB dữ liệu",
      badChoice:
        "Chia mảnh (sharding) database ra 8 vùng toàn cầu và tách thành 14 microservices 'để sẵn sàng cho quy mô như Google'.",
      goodChoice:
        "Xây kiến trúc Modular Monolith gọn gàng + 1 Postgres Managed (có standby dự phòng tự động để chịu lỗi) và nâng cấp cấu hình máy khi cần.",
      whyItWorks:
        "50 GB nằm gọn lỏn trong RAM của 1 chiếc server! Team vừa có độ sẵn sàng 99.95% nhờ standby, vừa tiết kiệm hàng năm trời né được ác mộng hệ phân tán.",
    },
    mustRemember: [
      "Quy tắc số 1 của hệ phân tán: đừng phân tán trừ khi thực sự cần Quy mô (Scale), Chịu lỗi (Fault Tolerance), hoặc Độ trễ địa lý (Geo-Latency).",
      "Hệ 1 máy chết toàn bộ; hệ phân tán chết TỪNG PHẦN (partial failure) — chính sự mập mờ đó làm nó cực khó thiết kế.",
      "Microservices giải quyết bài toán tổ chức (tách team làm việc độc lập), không phải phép thuật tăng tốc độ phần mềm.",
    ],
    commonPitfall: {
      title: "Khối Monolith Phân tán (Distributed Monolith)",
      explanation:
        "Tách code thành hàng chục microservices nhưng chúng vẫn phụ thuộc chặt vào nhau, gọi đồng bộ nối đuôi nhau và phải deploy cùng lúc — bạn dính trọn độ trễ & lỗi của hệ phân tán mà KHÔNG hưởng lợi gì về sự độc lập!",
    },
    diagramId: "single-vs-distributed",
  },
  {
    id: "law-and-society",
    number: "1.6",
    shortTitle: "Pháp lý, Bảo mật & Xã hội",
    title: "Hệ thống Dữ liệu, Pháp luật và Trách nhiệm Xã hội",
    readTime: "5 phút",
    accent: "blue",
    oneLineTakeaway:
      "Dữ liệu không chỉ là những con số 0 và 1 — các đạo luật như GDPR, quy định lưu trữ trong nước và đạo đức dữ liệu tác động trực tiếp đến cách bạn thiết kế kiến trúc.",
    tldr: [
      "Luật bảo vệ dữ liệu (GDPR ở châu Âu, CCPA ở California, Nghị định 13 ở Việt Nam) trao cho người dùng quyền xem, xuất và YÊU CẦU XÓA dữ liệu cá nhân.",
      "Xóa 1 người dùng ('Quyền được lãng quên') cực khó về mặt kiến trúc khi thông tin của họ đã bị nhân bản sang Cache, Data Warehouse, Kafka log, bản Backup và mô hình AI!",
      "Quy định Cư trú Dữ liệu (Data Residency) thường yêu cầu dữ liệu công dân nước nào phải nằm vật lý trong lãnh thổ nước đó — ảnh hưởng trực tiếp đến thiết kế Sharding đa vùng.",
      "Dữ liệu an toàn nhất là dữ liệu bạn không thu thập thừa: áp dụng Tối thiểu hóa dữ liệu (Data Minimization), mã hóa và phân quyền tối thiểu ngay từ ngày đầu.",
    ],
    everydayAnalogy: {
      title: "Mượn chìa khóa nhà của một người bạn",
      emoji: "🔑",
      story:
        "Khi bạn bè tin tưởng gửi bạn chìa khóa dự phòng (dữ liệu cá nhân), sự có trách nhiệm nghĩa là: chỉ mượn đúng lúc cần (tối thiểu hóa), cất vào tủ có khóa (mã hóa), tuyệt đối không lén đi đánh thêm 5 chìa khóa phụ phát cho hàng xóm (dữ liệu phái sinh không kiểm soát), và khi bạn đòi lại thì phải trả hoặc hủy TOÀN BỘ bản sao (quyền xóa dữ liệu)!",
      mappings: [
        { realWorld: "Chỉ mượn đúng thứ thực sự cần", architecture: "Tối thiểu hóa dữ liệu (Data Minimization)" },
        { realWorld: "Cất trong két có khóa riêng", architecture: "Mã hóa lưu trữ & truyền tải (Encryption)" },
        { realWorld: "Ghi sổ mọi bản sao đã tạo ra", architecture: "Truy vết nguồn gốc dữ liệu (Data Lineage)" },
        { realWorld: "Hủy sạch mọi bản sao khi bị đòi", architecture: "GDPR Quyền xóa / Crypto-Shredding" },
      ],
    },
    coreConcepts: [
      {
        name: "Vì sao Xóa Dữ liệu lại Khó trong Hệ thống Hiện đại?",
        tag: "Thực tế kiến trúc",
        summary:
          "Xóa 1 dòng trong Postgres thì dễ — cho tới khi bạn nhận ra email của user đó còn nằm trong Kafka log, file Parquet trên S3, Elasticsearch, bản backup 30 ngày và Snowflake!",
        concreteExample:
          "Mẫu kiến trúc thông minh: Crypto-Shredding — mã hóa thông tin cá nhân (PII) của mỗi user bằng 1 khóa mã hóa riêng lưu trong Key Vault. Khi user yêu cầu xóa, chỉ cần hủy chiếc khóa đó — mọi bản sao trong backup cũ lập tức biến thành chuỗi ký tự vô nghĩa!",
      },
      {
        name: "Cư trú Dữ liệu & Chủ quyền Số (Data Residency)",
        tag: "Thiết kế toàn cầu",
        summary:
          "Luật pháp ở EU, Việt Nam, Ấn Độ, Trung Quốc hay ngành tài chính/y tế quy định nghiêm ngặt nơi dữ liệu cá nhân được phép lưu vật lý hoặc truyền ra nước ngoài.",
        concreteExample:
          "Một phần mềm SaaS toàn cầu ghim khách hàng châu Âu vào shard database đặt tại Frankfurt và khách hàng Mỹ tại Virginia, chỉ gom số liệu tổng hợp đã ẩn danh về trung tâm.",
      },
      {
        name: "Dữ liệu là 'Tài sản Độc hại' & Tác động Xã hội",
        tag: "Đạo đức DDIA v2",
        summary:
          "Trước đây công ty hay tích trữ mọi byte dữ liệu 'phòng khi cần'. Nay dữ liệu nhạy cảm dư thừa là gánh nặng pháp lý (phạt hàng triệu đô khi lộ lọt, mất uy tín). Ngoài ra, dữ liệu thiên lệch còn tạo ra các quyết định AI bất công (duyệt vay, tuyển dụng).",
        concreteExample:
          "Thay vì tự lưu số thẻ tín dụng vào database của bạn, hãy mã hóa token qua cổng thanh toán (Stripe/VNPay) để nếu có sự cố rò rỉ cũng không lộ số thẻ khách hàng.",
      },
    ],
    realWorldCase: {
      companyContext: "Ứng dụng theo dõi sức khỏe mở rộng từ Mỹ sang châu Âu",
      badChoice:
        "Ghi thẳng email, tọa độ GPS và triệu chứng bệnh bằng chữ thường vào file log phân tích rồi đẩy hết về 1 kho S3 ở Mỹ lưu vĩnh viễn.",
      goodChoice:
        "Tách riêng thông tin định danh (PII) vào kho mã hóa theo vùng (dữ liệu EU ở lại EU), dùng mã ID ẩn danh trong log/analytics, và cài lịch tự động hết hạn dữ liệu cũ.",
      whyItWorks:
        "Đội phân tích vẫn thống kê xu hướng sản phẩm bình thường, trong khi yêu cầu xóa dữ liệu GDPR hoàn tất trong vài giây và giảm tối đa thiệt hại nếu có sự cố bảo mật.",
    },
    mustRemember: [
      "Hãy tính trước bài toán XÓA dữ liệu và CƯ TRÚ dữ liệu (Data Residency) ngay từ đầu — chắp vá sau khi đã nhân bản ra 20 kho dữ liệu là cực hình.",
      "Tối thiểu hóa dữ liệu là lá chắn tốt nhất: bạn không thể làm lộ hay bị phạt vì những dữ liệu nhạy cảm mà bạn chưa từng lưu.",
      "Tách rời PII (thông tin nhận dạng cá nhân) khỏi dữ liệu phân tích bằng ID ẩn danh hoặc kỹ thuật Crypto-Shredding.",
    ],
    commonPitfall: {
      title: "In thông tin cá nhân thẳng vào Log ứng dụng",
      explanation:
        "Viết `console.log(user)` chứa email, số điện thoại hay token sẽ đẩy thông tin nhạy cảm sang các hệ thống gom log bên thứ ba — nơi gần như không thể lần ra để xóa sau này.",
    },
    diagramId: "law-privacy",
  },
];

export const CHAPTER_1_FLASHCARDS_VI: Flashcard[] = [
  {
    id: "fc-1",
    lessonId: "thinking-in-tradeoffs",
    topic: "Triết lý cốt lõi",
    front: "Điều gì khiến ứng dụng hiện đại được gọi là 'data-intensive' thay vì 'compute-intensive'?",
    back: "Điểm nghẽn chính nằm ở khối lượng dữ liệu, độ phức tạp của dữ liệu và tốc độ dữ liệu thay đổi — chứ không phải tốc độ tính toán CPU thuần túy.",
    memoryHook: "Nghĩ tới Shopee & Grab, không phải render phim 3D.",
  },
  {
    id: "fc-2",
    lessonId: "thinking-in-tradeoffs",
    topic: "Hệ thống ghép",
    front: "Vì sao DDIA nói lập trình viên ứng dụng ngày nay thực chất là 'kiến trúc sư hệ thống dữ liệu'?",
    back: "Vì không 1 công cụ nào đáp ứng hết mọi nhu cầu, bạn ghép Database + Cache + Search + Queue lại với nhau — tạo thành một hệ thống dữ liệu phân tán mà chính code của bạn phải giữ đồng bộ.",
    memoryHook: "Postgres + Redis + Elasticsearch = Hệ thống dữ liệu CỦA BẠN.",
  },
  {
    id: "fc-3",
    lessonId: "oltp-vs-olap",
    topic: "OLTP vs OLAP",
    front: "Khác biệt lớn nhất về kiểu truy cập giữa OLTP và OLAP là gì?",
    back: "OLTP đọc/ghi rất ít dòng theo khóa ID với độ trễ mili-giây (phục vụ khách thật). OLAP quét hàng triệu dòng trên một vài cột để tính tổng hợp/báo cáo (phục vụ phân tích).",
    memoryHook: "Máy quét mã vạch thu ngân (OLTP) vs Báo cáo quý ở trụ sở (OLAP).",
  },
  {
    id: "fc-4",
    lessonId: "oltp-vs-olap",
    topic: "Cách lưu trữ",
    front: "Tại sao OLTP chuộng lưu theo dòng (Row) còn OLAP chuộng lưu theo cột (Columnar)?",
    back: "OLTP đọc/ghi trọn vẹn cả bản ghi cùng lúc (lưu theo dòng giữ các trường nằm sát nhau). OLAP chỉ tính tổng 2–3 cột trên hàng triệu dòng (lưu theo cột bỏ qua các cột thừa và nén cực tốt).",
    memoryHook: "Lấy nguyên hóa đơn = Theo dòng. Cộng đúng cột giá tiền = Theo cột.",
  },
  {
    id: "fc-5",
    lessonId: "oltp-vs-olap",
    topic: "Lakehouse",
    front: "Mô hình Data Lakehouse (VD: Apache Iceberg, Delta Lake) giải quyết vấn đề gì?",
    back: "Kết hợp chi phí lưu trữ siêu rẻ & sự linh hoạt của Data Lake (file trên S3/GCS) với tính kỷ luật, schema và giao dịch ACID của Data Warehouse.",
    memoryHook: "Giá rẻ như Data Lake + Kỷ luật như Data Warehouse.",
  },
  {
    id: "fc-6",
    lessonId: "system-of-record-vs-derived",
    topic: "System of Record",
    front: "Bài test nhanh nhất để phân biệt System of Record và Derived Data là gì?",
    back: "Hỏi: 'Nếu kho này bị xóa sạch hôm nay, ta có dựng lại được từ kho khác không?' Nếu CÓ = Derived Data. Nếu KHÔNG = System of Record.",
    memoryHook: "Hộ chiếu gốc (SoR) vs ảnh chụp trong điện thoại (Derived).",
  },
  {
    id: "fc-7",
    lessonId: "system-of-record-vs-derived",
    topic: "Đồng bộ dữ liệu",
    front: "Tại sao 'dual writes' (code API tự ghi đồng thời vào cả Postgres và Elasticsearch) lại nguy hiểm?",
    back: "Nếu 1 bên lỗi giữa chừng hoặc 2 yêu cầu chạy song song đến lệch thứ tự, hai kho dữ liệu sẽ âm thầm sai lệch nhau vĩnh viễn. Dùng Change Data Capture (CDC) giải quyết triệt để vấn đề này.",
    memoryHook: "Hai cú ghi song song = tranh chấp thứ tự & lệch dữ liệu âm thầm.",
  },
  {
    id: "fc-8",
    lessonId: "cloud-vs-self-hosting",
    topic: "Cloud-Native",
    front: "'Separation of Storage and Compute' là gì và vì sao nó cực quan trọng trong DDIA v2?",
    back: "Dữ liệu nằm bền vững trên Object Storage giá rẻ (S3/GCS), còn các node tính toán (Compute) không trạng thái có thể tăng/giảm về 0 độc lập — hết lãng phí máy nhàn rỗi và phục hồi cực nhanh.",
    memoryHook: "Kho nguyên liệu rẻ (S3) + chỉ gọi thêm đầu bếp lúc giờ cao điểm (Compute).",
  },
  {
    id: "fc-9",
    lessonId: "cloud-vs-self-hosting",
    topic: "Đánh đổi Cloud",
    front: "Khi nào tự vận hành (Self-Hosting / rời Cloud) lại có lợi về tài chính hơn dùng Cloud?",
    back: "Khi hệ thống có lưu lượng khổng lồ, cực kỳ ổn định 24/7 khiến chi phí thuê Cloud dài hạn và phí truyền mạng (egress) đắt hơn nhiều so với việc tự mua phần cứng và nuôi đội Ops.",
    memoryHook: "Ngày nào cũng chạy 200km thì mua xe; thỉnh thoảng đi thì gọi Grab.",
  },
  {
    id: "fc-10",
    lessonId: "distributed-vs-single-node",
    topic: "Phân tán",
    front: "3 lý do duy nhất thực sự thuyết phục để chuyển từ 1 máy (Single-Node) sang Hệ thống Phân tán là gì?",
    back: "1) Quy mô vượt giới hạn 1 máy mạnh nhất, 2) Chịu lỗi / luôn online khi hỏng máy hoặc sập datacenter, 3) Giảm độ trễ địa lý (đặt dữ liệu gần user toàn cầu).",
    memoryHook: "3 chữ S: Scale (Quy mô), Survival (Sống sót), Speed-of-light (Tốc độ ánh sáng).",
  },
  {
    id: "fc-11",
    lessonId: "distributed-vs-single-node",
    topic: "Microservices",
    front: "Lợi ích thực sự lớn nhất của Microservices là gì — và cái giá ẩn sau nó là gì?",
    back: "Lợi ích: Mở rộng TỔ CHỨC (nhiều team deploy độc lập không đụng nhau). Cái giá: Độ trễ mạng, lỗi bán phần, debug khó hơn và rất khó giữ nhất quán dữ liệu giữa các service.",
    memoryHook: "Microservices để scale ĐỘI NGŨ, không phải phép màu tăng tốc CPU.",
  },
  {
    id: "fc-12",
    lessonId: "law-and-society",
    topic: "Bảo mật & Xóa dữ liệu",
    front: "Kỹ thuật 'Crypto-Shredding' giúp thực hiện Quyền xóa dữ liệu (GDPR) trên cả bản backup như thế nào?",
    back: "Mã hóa dữ liệu cá nhân của mỗi user bằng 1 khóa riêng. Khi user yêu cầu xóa, chỉ cần hủy chiếc khóa đó — mọi bản sao lưu cũ trong kho backup lập tức không thể giải mã được nữa.",
    memoryHook: "Vứt chìa khóa duy nhất đi thay vì đi đập phá 100 chiếc két sắt.",
  },
];

export const CHAPTER_1_QUIZ_VI: QuizQuestion[] = [
  {
    id: "q-1",
    lessonId: "oltp-vs-olap",
    scenario:
      "Database thanh toán (PostgreSQL) của công ty bạn đột nhiên chậm từ 15ms lên 8 giây vào đúng 9 giờ sáng mỗi thứ Hai.",
    question:
      "Bạn phát hiện Giám đốc Kinh doanh mở dashboard BI join 40 triệu dòng đơn hàng cũ trực tiếp trên DB chính mỗi sáng thứ Hai. Giải pháp chuẩn sách giáo khoa DDIA là gì?",
    options: [
      "Tạo thêm 15 B-tree index cho tất cả các cột trong PostgreSQL",
      "Sao chép/ETL dữ liệu đơn hàng sang một kho OLAP lưu theo cột riêng (VD: BigQuery/Snowflake) để chạy dashboard",
      "Chuyển toàn bộ giao dịch thanh toán khách hàng vào S3 Data Lake",
      "Cache toàn bộ bảng 40 triệu dòng vào localStorage trên trình duyệt",
    ],
    correctIndex: 1,
    explanation:
      "Các truy vấn phân tích (OLAP) quét hàng chục triệu dòng sẽ chiếm sạch I/O và RAM của giao dịch vận hành (OLTP). Tách OLAP sang kho lưu trữ theo cột giúp bảo vệ checkout và chạy báo cáo nhanh hơn gấp nhiều lần.",
  },
  {
    id: "q-2",
    lessonId: "system-of-record-vs-derived",
    scenario:
      "Một bạn dev mới đề xuất lưu đánh giá sản phẩm của khách thẳng vào Elasticsearch để tìm cho nhanh, rồi viết cron job mỗi tiếng copy ngược về PostgreSQL.",
    question: "Tại sao kiến trúc này rất rủi ro theo nguyên lý System of Record?",
    options: [
      "Elasticsearch không lưu được văn bản dài quá 256 ký tự",
      "Nó biến một công cụ tìm kiếm phái sinh (Derived Data) thành System of Record, rất dễ mất dữ liệu và lỗi đồng bộ",
      "PostgreSQL chỉ là kho OLAP chứ không lưu được đánh giá sản phẩm",
      "Cron job bị cấm theo luật GDPR",
    ],
    correctIndex: 1,
    explanation:
      "Luôn ghi dữ liệu gốc vào System of Record (PostgreSQL) trước, sau đó mới phát sinh bản sao sang Elasticsearch. Như vậy nếu Elasticsearch gặp lỗi index, bạn luôn dựng lại sạch sẽ từ Postgres được.",
  },
  {
    id: "q-3",
    lessonId: "distributed-vs-single-node",
    scenario:
      "Một startup 4 người chuẩn bị ra mắt MVP với dự kiến 2.000 người dùng và tổng cộng 5 GB dữ liệu trong năm đầu tiên.",
    question: "Lựa chọn kiến trúc nào đúng tư duy đánh đổi của DDIA v2 nhất?",
    options: [
      "Shard dữ liệu ra 12 node toàn cầu và tách ngay thành 10 microservices từ ngày đầu",
      "Xây ứng dụng modular gọn gàng chạy trên 1 database Postgres Managed (có standby tự động dự phòng lỗi)",
      "Mua đứt 8 máy chủ vật lý đặt trung tâm dữ liệu để né tiền Cloud",
      "Không dùng database mà ghi file thô lên siêu máy tính HPC",
    ],
    correctIndex: 1,
    explanation:
      "5 GB nằm lọt thỏm trong RAM của 1 máy chủ! Tránh phân tán sớm giúp team 4 người ship tính năng cực nhanh với giao dịch ACID đơn giản, còn standby managed đã lo phần chịu lỗi.",
  },
  {
    id: "q-4",
    lessonId: "cloud-vs-self-hosting",
    scenario:
      "Hệ thống phân tích của bạn chỉ chạy query nặng 2 tiếng mỗi sáng và hoàn toàn rảnh rỗi 22 tiếng còn lại trong ngày, trong khi phải lưu tới 80 TB dữ liệu lịch sử.",
    question: "Mẫu kiến trúc Cloud-Native nào tiết kiệm tiền nhất trong trường hợp này?",
    options: [
      "Gắn cứng 80 TB ổ SSD vào 32 máy ảo database bật liên tục 24/7",
      "Tách rời Lưu trữ & Tính toán: để 80 TB trên Object Storage giá rẻ (S3/GCS) và chỉ bật cụm Compute đúng 2 tiếng buổi sáng",
      "Đưa toàn bộ 80 TB vào RAM của Redis",
      "Chạy phân tích ngay trên điện thoại của người dùng",
    ],
    correctIndex: 1,
    explanation:
      "Tách rời Lưu trữ và Tính toán giúp bạn chỉ trả phí Object Storage siêu rẻ cho 80 TB suốt 24/7, còn tiền máy tính toán chỉ trả đúng 2 tiếng chạy báo cáo rồi tắt về 0!",
  },
  {
    id: "q-5",
    lessonId: "system-of-record-vs-derived",
    scenario:
      "API đổi tên tài khoản của bạn chạy `await db.updateUser()` rồi gọi tiếp `await searchIndex.updateUser()`. Thỉnh thoảng khi user bấm sửa 2 lần liền, Postgres lưu 'Minh_2' nhưng Search lại kẹt mãi ở 'Minh_1'.",
    question: "Bạn vừa đụng phải lỗi kinh điển nào và sửa ra sao?",
    options: [
      "Lỗi nén cột — chuyển sang lưu file CSV",
      "Lỗi tranh chấp thứ tự do Dual-write — thay bằng Change Data Capture (CDC) / event log có thứ tự từ System of Record",
      "Thiếu microservices — tách API thành 5 service nhỏ hơn",
      "Bị khóa chặt vào Cloud — chuyển về máy chủ vật lý",
    ],
    correctIndex: 1,
    explanation:
      "Hai lệnh ghi song song (dual writes) có thể đến hai kho dữ liệu theo thứ tự ngược nhau hoặc rớt một bên. Dùng CDC đọc từ log có thứ tự của System of Record đảm bảo mọi kho phái sinh cập nhật đúng thứ tự tuyệt đối.",
  },
  {
    id: "q-6",
    lessonId: "distributed-vs-single-node",
    scenario:
      "Một công ty có 150 kỹ sư cùng làm trên 1 codebase khổng lồ, tốn nửa tuần chỉ để giải quyết merge conflict và xếp hàng chờ deploy 4 tiếng.",
    question: "DDIA v2 nhìn nhận việc chuyển sang Microservices trong tình huống này như thế nào?",
    options: [
      "Một sự đánh đổi hợp lý: chấp nhận phức tạp lúc chạy để đổi lấy khả năng mở rộng tổ chức giúp các team ship code độc lập",
      "Chắc chắn sẽ giúp mọi API tự động chạy nhanh gấp 10 lần",
      "Hoàn toàn không có nhược điểm nào về vận hành",
      "Chỉ nên dùng khi dữ liệu vượt quá 100 TB",
    ],
    correctIndex: 0,
    explanation:
      "Microservices chủ yếu là sự đánh đổi về kiến trúc tổ chức: nó gỡ nút thắt deploy cho đội ngũ kỹ sư đông đảo, với cái giá là độ trễ mạng, lỗi bán phần và vận hành phức tạp hơn.",
  },
  {
    id: "q-7",
    lessonId: "law-and-society",
    scenario:
      "Một khách hàng ở châu Âu yêu cầu xóa toàn bộ dữ liệu cá nhân theo luật GDPR. Dữ liệu hiện nằm ở Postgres, Kafka, Elasticsearch và cả các bản backup 90 ngày trên S3.",
    question: "Hướng kiến trúc nào giúp tuân thủ luật gọn gàng và khả thi nhất?",
    options: [
      "Giải nén từng file backup 90 ngày rồi sửa xóa thủ công bằng tay",
      "Nói với khách rằng bản backup không tính và bỏ qua các kho phái sinh",
      "Tách PII sau mã ID ẩn danh và mã hóa PII mỗi user bằng khóa riêng có thể hủy (Crypto-Shredding) kết hợp luồng xóa tự động",
      "Ngừng sao lưu (backup) database hoàn toàn",
    ],
    correctIndex: 2,
    explanation:
      "Giữ bảng phân tích ẩn danh qua ID và mã hóa PII bằng khóa riêng từng user (Crypto-Shredding) giúp bạn vô hiệu hóa dữ liệu cá nhân trên cả bản backup bất biến mà không làm hỏng báo cáo tổng hợp.",
  },
  {
    id: "q-8",
    lessonId: "oltp-vs-olap",
    scenario:
      "Team Data rất thích giá siêu rẻ của việc lưu file Parquet trên S3 (Data Lake), nhưng than phiền rằng ghi đồng thời dễ làm hỏng bảng và rất khó cập nhật/xóa từng dòng khi có yêu cầu GDPR.",
    question: "Kiến trúc hiện đại nào trong DDIA v2 giải quyết trực tiếp nỗi đau này?",
    options: [
      "Data Lakehouse (dùng định dạng bảng mở như Apache Iceberg hoặc Delta Lake trên Object Storage)",
      "Thay S3 bằng Redis trong bộ nhớ RAM",
      "Lưu toàn bộ dữ liệu vào cookie trình duyệt",
      "Đưa hết analytics quay lại chạy trên server đăng nhập OLTP",
    ],
    correctIndex: 0,
    explanation:
      "Các định dạng bảng Lakehouse như Apache Iceberg và Delta Lake bổ sung giao dịch ACID, quản lý tiến hóa schema và xóa từng dòng ngay trên nền Object Storage giá rẻ của Data Lake.",
  },
];

export const LAB_SCENARIOS_VI: LabScenario[] = [
  {
    id: "coffee-startup",
    name: "Chuỗi Cà phê Địa phương (MVP)",
    tagline: "3 kỹ sư • 15 cửa hàng • 2 GB dữ liệu",
    description:
      "App đặt cà phê & tích điểm cho một chuỗi quán trong thành phố. Lưu lượng vừa phải, team nhỏ cần ra tính năng thật nhanh.",
    userLoad: "150 req/phút",
    dataVolume: "2 GB",
    idealConfig: {
      workloadSplit: "shared-db",
      dataStrategy: "direct-reads",
      hosting: "cloud-managed",
      topology: "single-node",
    },
    idealReasoning:
      "Giữ đơn giản tối đa! Với 2 GB và 150 req/phút, duy nhất 1 database Postgres Managed trên Cloud xử lý nhẹ như lông hồng. Đừng tự rước gánh nặng OLAP, cache hay cụm phân tán quá sớm.",
  },
  {
    id: "flash-commerce",
    name: "Sàn TMĐT Flash Sale Toàn cầu",
    tagline: "45 kỹ sư • Traffic vọt 50x • 12 TB dữ liệu",
    description:
      "Hàng triệu khách lướt sản phẩm, tìm kiếm gõ sai chính tả, săn deal giờ vàng tăng đột biến, trong khi phòng tài chính xem báo cáo biên lợi nhuận trực tiếp.",
    userLoad: "40.000 req/giây đỉnh",
    dataVolume: "12 TB",
    idealConfig: {
      workloadSplit: "separate-olap",
      dataStrategy: "sor-plus-derived",
      hosting: "cloud-managed",
      topology: "distributed",
    },
    idealReasoning:
      "Combo kinh điển chuẩn DDIA: tách riêng OLAP để báo cáo không làm treo thanh toán, dùng SoR + Redis/Search làm dữ liệu phái sinh để lướt hàng siêu mượt, tận dụng Cloud co giãn cho cú sốc Flash Sale 50x, và chạy phân tán đảm bảo uptime toàn cầu.",
  },
  {
    id: "steady-telemetry",
    name: "Công ty Cảm biến IoT Quy mô Lớn",
    tagline: "90 kỹ sư • Tải đều tăm tắp 24/7 • 400 TB",
    description:
      "Hàng triệu cảm biến nhà máy gửi lưu lượng đều đặn 24/24 suốt 365 ngày. Hóa đơn thuê Cloud và phí băng thông vừa cán mốc 12 triệu USD/năm.",
    userLoad: "250.000 sự kiện/giây đều",
    dataVolume: "400 TB",
    idealConfig: {
      workloadSplit: "separate-olap",
      dataStrategy: "sor-plus-derived",
      hosting: "self-hosted",
      topology: "distributed",
    },
    idealReasoning:
      "Vì tải vừa KHỔNG LỒ lại vừa ĐỀU ĐẶN 24/7, tự vận hành hạ tầng (Self-Hosting / rời Cloud) giúp giảm mạnh chi phí hàng năm — kết hợp cụm phân tán và OLAP riêng để gánh 400 TB ngon lành.",
  },
  {
    id: "b2b-saas",
    name: "Nền tảng HR Analytics B2B",
    tagline: "12 kỹ sư • 800 công ty • 40 GB dữ liệu",
    description:
      "Các công ty quản lý hồ sơ nhân sự hằng ngày (OLTP) và ban lãnh đạo rất hay chạy báo cáo phân tích quỹ lương nhiều năm (OLAP).",
    userLoad: "1.200 req/phút",
    dataVolume: "40 GB",
    idealConfig: {
      workloadSplit: "separate-olap",
      dataStrategy: "sor-plus-derived",
      hosting: "cloud-managed",
      topology: "single-node",
    },
    idealReasoning:
      "40 GB nằm gọn trên 1 máy chủ OLTP Managed (có standby dự phòng), nên chưa cần phân tán/sharding phức tạp — NHƯNG rất nên tách báo cáo nặng sang kho OLAP riêng và thêm lớp cache/search phái sinh!",
  },
];

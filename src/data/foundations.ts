type Explanation = [
  title: string,
  context: string,
  reasoning: string,
  ...details: string[],
];
export const foundations: Record<
  string,
  { pages: string; vi: Explanation; en: Explanation }
> = {
  "1.1": {
    pages: "1–3",
    vi: [
      "Khi nào dữ liệu trở thành bài toán khó?",
      "Hãy hình dung một cửa hàng vừa mở. Một cơ sở dữ liệu đủ để lưu đơn và tìm đơn theo mã. Rồi khách muốn tìm sản phẩm bằng vài từ gõ sai, còn kế toán muốn xem doanh thu nhiều năm. Vẫn là cửa hàng ấy, nhưng mỗi câu hỏi đòi hỏi một cách tổ chức và truy cập dữ liệu khác nhau.",
      "Bạn có thể thêm chỉ mục tìm kiếm và kho phân tích. Đổi lại, một lần sửa giá giờ phải đi tới nhiều nơi. Nếu một nơi ngừng hoạt động, nơi nào còn trả lời được và câu trả lời có thể cũ bao lâu? Đó là lúc quản lý dữ liệu trở thành thử thách chính của ứng dụng, dù từng phép tính riêng lẻ rất đơn giản.",
    ],
    en: [
      "When does data become the hard part?",
      "A new shop can store and retrieve orders by ID in one database. Soon customers want typo-tolerant search and finance wants years of sales. Each question favors a different way of organizing and accessing the same data.",
      "A search index and an analytical store can help, but now a price change has to reach several places. If one is down, which answers can still be served, and how stale may they be? Managing data has become the hard part even though each calculation is simple.",
    ],
  },
  "1.2": {
    pages: "3–10",
    vi: [
      "Vì sao cùng dữ liệu lại cần hai cách đọc?",
      "Lúc thanh toán, bạn tìm một mặt hàng, kiểm tra tồn kho và cập nhật vài dòng. Đây là tải OLTP. Khi hỏi mặt hàng nào bán chạy nhất từng quý, bạn đọc rất nhiều dòng nhưng chỉ cần vài cột. Đây là tải OLAP. Một báo cáo hoàn toàn đúng vẫn có thể làm khách xếp hàng vì hai việc cùng tranh tài nguyên.",
      "ETL lấy dữ liệu từ các hệ thống vận hành, biến đổi rồi nạp vào kho phân tích. Đổi lại, báo cáo chỉ mới đến lần nạp gần nhất. Hồ dữ liệu giữ được nhiều dạng dữ liệu thô để xử lý sau. Lakehouse bổ sung cách quản lý bảng trên nền lưu trữ ấy. Với phát hiện gian lận cần cả lịch sử lẫn quyết định tức thì, hãy xét cả phương án xử lý hỗn hợp.",
    ],
    en: [
      "Why read the same data two ways?",
      "Checkout finds an item, checks stock and updates a few rows. That is OLTP. Ranking products by quarter scans many rows but needs only a few columns. That is OLAP. Even a correct report can delay customers when both compete for resources.",
      "ETL extracts, transforms and loads operational data into a warehouse. Reports then reflect the latest load. A lake can retain varied raw inputs for later processing. A lakehouse adds table management over that storage. Fraud detection may need both historical analysis and an immediate decision, making hybrid processing worth considering.",
    ],
  },
  "1.3": {
    pages: "10–12",
    vi: [
      "Hai bản ghi bất đồng thì tin bản nào?",
      "Giả sử bạn xóa toàn bộ chỉ mục tìm kiếm. Nếu còn danh mục sản phẩm và quy tắc lập chỉ mục, bạn có thể tạo lại nó. Thử làm ngược lại. Chỉ mục có thể chỉ giữ vài từ đã chuẩn hóa, nên không đủ để khôi phục mô tả gốc. Phép thử này cho biết dữ liệu phụ thuộc vào nhau theo chiều nào.",
      "Hãy xác định nguồn chuẩn cho từng sự kiện nghiệp vụ. Hệ thống đơn hàng có thể quyết định số lượng đã đặt, còn hệ thống thanh toán quyết định số tiền đã thu. Mỗi bản dẫn xuất cần một đường nhận thay đổi và một cách sửa sai nếu bỏ lỡ cập nhật. Dựng lại được cũng chưa chắc dựng lại kịp lúc cần.",
    ],
    en: [
      "Which copy wins a disagreement?",
      "Delete the search index and the catalog plus indexing rules can rebuild it. Try the reverse. An index may retain only normalized tokens, too little to recover the original descriptions. This thought experiment reveals the direction of dependency.",
      "Identify an authority for each business fact. Orders may own quantities while payments own the amount collected. Each derived copy needs an update path and a way to repair missed changes. Being able to rebuild says little about how long recovery takes.",
    ],
  },
  "1.4": {
    pages: "12–19",
    vi: [
      "Thuê dịch vụ thì ai vận hành phần còn lại?",
      "Thuê máy ảo và thuê cơ sở dữ liệu được quản lý là hai mức giao việc khác nhau. Ở mức thứ hai, nhà cung cấp có thể lo vá lỗi và sao lưu. Đội ứng dụng vẫn phải chọn cấu hình, theo dõi hóa đơn và thử khôi phục để biết có lấy lại dữ liệu đúng hạn không.",
      "Tách lưu trữ khỏi tính toán cho phép tăng số máy chạy báo cáo mà không chuyển cả kho. Nhưng máy mới phải đọc dữ liệu qua mạng. Với tải ngắn và thất thường, co giãn có thể tiết kiệm đáng kể. Với tải ổn định, hãy so cả chi phí truyền dữ liệu, thời gian nhàn rỗi và nhân lực vận hành trước khi kết luận.",
    ],
    en: [
      "Who operates what you rent?",
      "Renting a VM and using a managed database delegate different tasks. A provider may patch and back up the database. The application team still chooses settings, monitors costs and tests whether recovery meets its deadline.",
      "Separate storage and compute let a report use more workers without relocating the warehouse. New workers still fetch data over a network. Elasticity can pay off for bursts. For steady workloads, compare transfer charges, idle capacity and operational labor too.",
    ],
  },
  "1.5": {
    pages: "19–24",
    vi: [
      "Thêm máy giải quyết giới hạn nào?",
      "Nếu dữ liệu còn vừa một máy, vì sao vẫn cần nhiều máy? Có thể khách hàng ở xa, dịch vụ phải tiếp tục khi một máy hỏng hoặc dữ liệu phải nằm trong một vùng nhất định. Mỗi lý do dẫn tới một thiết kế khác. Thêm bản sao gần người đọc và chia dữ liệu để tăng sức ghi giải quyết hai vấn đề riêng.",
      "Mỗi lần chuyển lời gọi nội bộ thành yêu cầu qua mạng, bạn thêm khả năng một bên đã làm xong nhưng bên kia không nhận được kết quả. Một tác vụ tính toán dài có thể chạy lại từ điểm lưu gần nhất. Một khách hàng đang chờ xác nhận thanh toán lại cần biết có nên thử lần nữa hay không. Cùng một lỗi, hậu quả tùy loại công việc.",
    ],
    en: [
      "Which limit does another machine remove?",
      "Why use several machines when one holds the data? Distant users, availability during failure and regional storage constraints lead to different designs. A nearby read replica solves a different problem from partitioning for write throughput.",
      "Turning a local call into a network request introduces a possibility that one side finishes while the other misses the result. A long computation can restart from a checkpoint. A customer awaiting payment confirmation needs to know whether to retry. The consequence depends on the workload.",
    ],
  },
  "1.6": {
    pages: "24–26",
    vi: [
      "Giữ một bản ghi có thể tốn gì ngoài tiền lưu trữ?",
      "Một địa chỉ IP riêng lẻ có vẻ ít tiết lộ. Một chuỗi địa chỉ kèm thời gian có thể cho thấy người dùng đã di chuyển qua những đâu. Khả năng nối nhiều quan sát làm dữ liệu hữu ích cho phân tích, đồng thời khiến việc lộ dữ liệu nguy hiểm hơn.",
      "Trước khi lưu, hãy hỏi quyết định nào thực sự cần đến dữ liệu đó. Nếu chỉ cần thống kê theo vùng, có cần giữ lịch sử chính xác của từng người? Khi phải sửa hoặc xóa, hãy lần theo cả bản sao và dữ liệu dẫn xuất. Nghĩa vụ cụ thể tùy mục đích và luật áp dụng.",
    ],
    en: [
      "What else does retention cost?",
      "A single IP address may reveal little. A time series of addresses can suggest someone’s movements. Linking observations makes them useful for analysis and raises the stakes of a disclosure.",
      "Ask which decision requires the data. If the goal is regional statistics, do you need individual histories? For corrections and deletion, trace copies and derived records too. Specific obligations depend on purpose and jurisdiction.",
    ],
  },
  "2.1": {
    pages: "1–5",
    vi: [
      "Vì sao bảng tin nhanh lại làm việc đăng bài nặng hơn?",
      "Để dựng bảng tin, hệ thống tìm những người bạn theo dõi, lấy bài mới của từng người rồi trộn theo thời gian. Nếu cứ năm giây lại hỏi, phần lớn việc trộn có thể lặp lại ngay cả khi không có bài mới. Sách dùng ví dụ này để biến yêu cầu “bài phải hiện nhanh” thành một bài toán đo được.",
      "Có thể làm trước lúc đăng bằng cách chèn mã bài vào bảng tin của từng người theo dõi. Đọc sẽ nhẹ đi nhưng một tác giả nổi tiếng có thể tạo hàng triệu việc trong chốc lát. Đưa việc vào hàng đợi giúp hấp thụ đỉnh tải, đồng thời làm bài xuất hiện trễ hơn. Vì thế cần đo riêng thời gian mở bảng tin và thời gian bài mới đến được người đọc.",
    ],
    en: [
      "Why can fast timelines make posting expensive?",
      "A feed query finds followed accounts, fetches recent posts and merges them by time. Polling every five seconds repeats much of that work even when nothing changes. This turns a vague freshness requirement into a measurable workload.",
      "Precompute by inserting a post ID into followers’ timelines at publication. Reads get cheaper, but a celebrity can create millions of tasks at once. A queue absorbs the burst while delaying visibility. Measure time to open the feed separately from time until a new post appears.",
    ],
  },
  "2.2": {
    pages: "5–11",
    vi: [
      "Máy chủ xử lý nhanh, tại sao người dùng vẫn chờ?",
      "Một yêu cầu mất 20 ms để xử lý nhưng đã chờ 180 ms mới đến lượt. Chưa tính mạng, người dùng đã đợi 200 ms. Khi tải gần công suất, hàng đợi dài ra. Nếu khách hết hạn chờ rồi đồng loạt gửi lại, chính những lần thử lại có thể giữ hệ thống trong tình trạng quá tải.",
      "p99 là ngưỡng mà khoảng 99% lượt đo không vượt quá. Giả sử một trang phải đợi 20 lời gọi độc lập, mỗi lời gọi có 1% khả năng vượt ngưỡng. Xác suất ít nhất một lời gọi chậm là 1 − 0,99²⁰ ≈ 18,2%. Vì vậy hãy đặt mục tiêu SLO cho trải nghiệm đầu cuối, nêu rõ khoảng đo và cách tính các lượt hết hạn. SLA còn nêu cam kết và hệ quả khi vi phạm.",
    ],
    en: [
      "Why can a fast server feel slow?",
      "A request needs 20 ms of service after 180 ms in a queue. The user waits 200 ms before network time. Queues grow near capacity. Synchronized retries after timeouts can sustain the overload.",
      "About 99% of observations fall at or below p99. Suppose a page waits for 20 independent calls with a 1% chance each of crossing a threshold. The chance at least one crosses it is 1 − 0.99²⁰ ≈ 18.2%. Define an end-to-end SLO with a measurement window and timeout policy. An SLA also specifies commitments and consequences.",
    ],
  },
  "2.3": {
    pages: "11–17",
    vi: [
      "Một máy hỏng có phải là dịch vụ hỏng?",
      "Một ổ đĩa hỏng là lỗi thành phần (fault). Nếu hệ thống vẫn trả dữ liệu đúng và đúng hạn thì người dùng chưa gặp sự cố dịch vụ (failure). Muốn đánh giá độ tin cậy, trước hết phải nói rõ dịch vụ đã hứa điều gì và cần chịu được những loại lỗi nào.",
      "Hai máy dùng chung nguồn điện có thể cùng tắt. Hai vùng chạy cùng phiên bản lỗi có thể cùng hỏng vì một đầu vào. Đếm bản sao chưa cho biết chúng độc lập đến đâu. Khi điều tra sự cố, hãy tìm cả điều kiện khiến một sai sót lan rộng và lý do công cụ giám sát hay quy trình khôi phục chưa chặn được nó.",
    ],
    en: [
      "Does a broken machine mean a broken service?",
      "A disk fault need not cause a service failure if users still receive correct results on time. Reliability starts with a promise about behavior and a description of the faults the system should tolerate.",
      "Two machines can share power. Two regions running the same faulty release can fail on the same input. Replica counts tell little about independence. Investigate what allowed a mistake to spread and why monitoring and recovery procedures did not contain it.",
    ],
  },
  "2.4": {
    pages: "17–20",
    vi: [
      "Tăng gấp đôi cái gì?",
      "Một triệu tài khoản ít hoạt động có thể tạo ít tải hơn một nhóm nhỏ đăng liên tục. Chọn tham số tải theo công việc đang tốn tài nguyên. Với bảng tin, ngoài số bài mỗi giây còn phải biết phân bố số người theo dõi của những người thực sự đăng bài.",
      "Thử hai thí nghiệm. Giữ nguyên tài nguyên, tăng tải rồi đo độ trễ. Sau đó giữ mục tiêu độ trễ, tăng tải và đo chi phí cần thêm. Nếu mọi máy cùng chờ một khóa hoặc cùng ghi vào một nơi, nhân đôi số máy ứng dụng có thể chỉ làm hàng đợi dài hơn.",
    ],
    en: [
      "What exactly doubles?",
      "A million idle accounts may generate less work than a small group posting constantly. Choose parameters tied to resource consumption. For feeds, measure posting rate and the follower distribution of people actually posting.",
      "Run two experiments. Fix resources and observe latency as load rises. Then fix the latency target and measure the extra cost. If workers all wait on one lock or destination, doubling workers may only lengthen the queue.",
    ],
  },
  "2.5": {
    pages: "20–25",
    vi: [
      "Đội tiếp theo có dám đổi hệ thống không?",
      "Một hệ thống chạy tốt hôm nay vẫn có thể rất khó bảo trì. Người trực cần nhìn thấy điều gì đang xảy ra và có công cụ xử lý. Người sửa mã cần hiểu phần việc của mình mà không phải nhớ mọi chi tiết của toàn hệ thống. Người phát triển tính năng cần thay đổi từng phần mà ít ảnh hưởng đến phần còn lại.",
      "Ba nhu cầu ấy tương ứng với khả năng vận hành, tính đơn giản và khả năng tiến hóa. Hãy thử bằng một lần chuyển cơ sở dữ liệu. Nếu phát hiện lỗi sau khi đã ghi vào nơi mới, bạn quay lại bằng cách nào mà không mất những lần ghi đó? Câu trả lời cho biết việc chuyển đổi thực sự có thể đảo ngược đến đâu.",
    ],
    en: [
      "Can the next team safely change the system?",
      "A system running well today may be difficult to maintain. Operators need visibility and controls. Developers need to reason locally. Teams adding features need to change one part without disturbing the rest.",
      "These are operability, simplicity and evolvability. Test them with a database migration. If a problem appears after writes reach the new database, how will you switch back without losing those writes? That question exposes the real limits of reversibility.",
    ],
  },
  "3.1": {
    pages: "1–8, 16–21",
    vi: [
      "Một hồ sơ là một dòng hay một cây dữ liệu?",
      "Trong chương trình, hồ sơ có thể là một đối tượng chứa danh sách công việc và trường học. Khi lưu vào nhiều bảng, bạn cần ghép các dòng lại để dựng đối tượng. Công cụ ORM làm hộ một phần việc đó, nhưng cách nó tải dữ liệu vẫn có thể tạo ra nhiều truy vấn nhỏ. Nếu thường đọc toàn bộ hồ sơ, một tài liệu lồng nhau có thể thuận tiện hơn.",
      "Sự thuận tiện đổi chiều khi bạn chỉ cần một trường trong tài liệu lớn hoặc phải sửa cùng một thông tin ở nhiều hồ sơ. Cơ sở dữ liệu cho phép thêm trường tùy ý cũng không làm cấu trúc biến mất. Mã đọc vẫn phải biết cách hiểu bản cũ thiếu trường mới. Đó là khác biệt giữa kiểm tra cấu trúc khi ghi và diễn giải cấu trúc khi đọc.",
    ],
    en: [
      "Is a profile a row or a tree?",
      "In code a profile can contain lists of jobs and schools. Relational storage requires assembling rows into that object. An ORM helps, yet its loading strategy may issue many small queries. A nested document is convenient when the entire profile is usually read together.",
      "That advantage can reverse when you need one field of a large document or update shared facts across profiles. Flexible fields still leave a schema in the reader. It must interpret older records missing new fields. This is the difference between enforcing structure on write and interpreting it on read.",
    ],
  },
  "3.2": {
    pages: "8–14",
    vi: [
      "Vì sao phải nối bảng nếu có thể chép tên vào hồ sơ?",
      "Nếu mỗi công việc chỉ thuộc một người, nhúng danh sách công việc vào hồ sơ là tự nhiên. Nhưng nhiều người cùng làm cho một công ty, và mỗi người từng làm cho nhiều công ty. Bây giờ công ty có danh tính riêng. Sao chép tên vào mọi hồ sơ khiến một lần đổi tên trở thành hàng nghìn lần cập nhật.",
      "Chuẩn hóa lưu sự kiện dùng chung ở một nơi và tham chiếu bằng mã ổn định. Khi đọc, phép nối khôi phục thông tin cần hiển thị. Bạn vẫn có thể lưu sẵn kết quả nối để đọc nhanh hơn. Khi đó phải quyết định ai cập nhật bản sao, sai lệch được phép tồn tại bao lâu và cách phát hiện cập nhật bị bỏ sót.",
    ],
    en: [
      "Why join when you can copy a name?",
      "Embedding jobs is natural when each belongs to one person. But many people work for one company and each person may work for many companies. The company has its own identity. Copying its name everywhere turns a rename into thousands of updates.",
      "Normalization stores a shared fact once and references it by stable ID. A join restores display information. You can precompute the join for faster reads, provided you decide who updates the copies, how stale they may be and how to detect missed updates.",
    ],
  },
  "3.3": {
    pages: "14–16",
    vi: [
      "Một dòng trong báo cáo thật ra đếm gì?",
      "Bắt đầu bằng câu hỏi “doanh thu theo nhóm hàng và theo tháng là bao nhiêu?”. Mỗi dòng trong bảng sự kiện ghi một lần bán một sản phẩm cùng số lượng, số tiền và mã tham chiếu. Bảng chiều mô tả sản phẩm, ngày, cửa hàng hoặc khách hàng. Các chiều cho biết cách lọc và nhóm, còn số đo cho biết đại lượng cần tổng hợp.",
      "Khi các chiều nối trực tiếp vào bảng sự kiện, sơ đồ trông như ngôi sao. Nếu tách nhóm hàng thành bảng riêng nối qua sản phẩm, ta có thêm nhánh của mô hình bông tuyết. Tách bảng giảm lặp nhưng tăng số bước nối. Dù chọn cách nào, hãy kiểm tra một dòng bán hàng có bị nhân lên khi nối với nhiều nhãn sản phẩm hay không.",
    ],
    en: [
      "What does a reporting row count?",
      "Start with monthly revenue by category. Each fact row records a product sale with quantity, amount and reference IDs. Dimensions describe products, dates, stores or customers. Dimensions support filtering and grouping. Measures supply the values to aggregate.",
      "Direct links to the fact table form a star. Moving category into a separate table behind product creates a snowflake branch. Splitting reduces duplication but adds joins. In either design, check whether joining multiple product tags multiplies a sale before summing it.",
    ],
  },
  "3.4": {
    pages: "21–30",
    vi: [
      "Khi nào đường đi quan trọng hơn từng bản ghi?",
      "Một người có thể khai nơi sinh là thành phố, người khác chỉ ghi quốc gia. Muốn tìm người sinh ở Mỹ hiện sống tại châu Âu, bạn không biết trước phải đi qua bao nhiêu cấp địa lý. Viết cố định hai phép nối sẽ ngầm giả định mọi nơi đều có cùng số cấp.",
      "Trong đồ thị thuộc tính, đỉnh biểu diễn người và địa điểm, cạnh có hướng biểu diễn quan hệ. Cypher cho phép mô tả mẫu đường đi cần tìm. SQL đệ quy cũng làm được, bằng cách mở rộng tập địa điểm qua từng vòng rồi lấy giao hai tập người. Cách biểu diễn nào giúp bạn dễ kiểm tra điều kiện đúng hơn? Đó là câu hỏi khác với truy vấn nào chạy nhanh hơn.",
    ],
    en: [
      "When does the path matter more than the row?",
      "One person lists a city as birthplace, another a country. Finding people born in the US and living in Europe requires an unknown number of geographic steps. Hard-coding two joins assumes a fixed depth.",
      "In a property graph, vertices represent people and places and directed edges express relationships. Cypher describes a path pattern. Recursive SQL can expand locations iteratively and intersect the two sets of people. Ease of checking the logic and execution speed are separate questions.",
    ],
  },
  "3.5": {
    pages: "30–38",
    vi: [
      "Từ quan hệ trực tiếp đến kết luận suy ra",
      "Một bộ ba RDF có thể đọc thành câu ngắn gồm chủ thể, quan hệ và đối tượng. Ví dụ, Idaho thuộc Hoa Kỳ. Dùng định danh thống nhất giúp ghép thông tin từ nhiều nguồn dù tên hiển thị khác nhau. Trong SPARQL, bạn để biến ở vị trí chưa biết rồi tìm những giá trị thỏa đồng thời các mẫu đã nêu.",
      "Datalog cho phép đặt tên cho một quan hệ suy ra bằng quy tắc. Trước hết ghi nhận mọi cặp trực tiếp. Nếu A đã thuộc B và B trực tiếp thuộc C, thêm cặp A thuộc C. Lặp đến khi không còn cặp mới. Với tập địa điểm hữu hạn, chỉ thêm cặp chưa thấy giúp quá trình dừng ngay cả khi dữ liệu có vòng.",
    ],
    en: [
      "From direct facts to inferred relationships",
      "An RDF triple reads like a short sentence with a subject, predicate and object. Idaho is within the United States. Shared identifiers let sources connect even if labels differ. SPARQL fills variables with values satisfying the requested patterns together.",
      "Datalog names derived relations through rules. Start with direct pairs. If A is known to be within B and B is directly within C, add A within C. Repeat until no new pairs appear. For a finite set of locations, adding only unseen pairs lets this process terminate even with cycles.",
    ],
  },
  "3.6": {
    pages: "38–41",
    vi: [
      "Màn hình muốn thấy gì, máy chủ phải làm gì?",
      "Một màn hình chat muốn lấy tên kênh, các tin gần nhất và tên người gửi. Với GraphQL, máy khách nêu những trường cần lấy theo cấu trúc lồng nhau. Phản hồi có thể lặp tên cùng một người ở nhiều tin, dù máy chủ chỉ lưu một hồ sơ và mỗi tin chỉ giữ mã người gửi.",
      "Điểm quan trọng là tách hình dạng dữ liệu truyền qua API khỏi cách lưu bên dưới. Nếu mỗi tin lại gọi một lần để tìm người gửi, một yêu cầu gọn trên mạng có thể gây hàng chục truy vấn bên trong. Hãy đếm số lần truy cập thực tế và xem những mã nào có thể gom chung.",
    ],
    en: [
      "What does the screen need from the server?",
      "A chat screen needs channel names, recent messages and senders. GraphQL lets the client request nested fields. A response may repeat the same name across messages even though storage holds one profile and messages refer to its ID.",
      "Separate the API response shape from the storage model. Fetching each sender independently can turn one compact request into dozens of database calls. Count actual accesses and look for IDs that can be fetched together.",
    ],
  },
  "3.7": {
    pages: "41–45",
    vi: [
      "Yêu cầu đặt chỗ khác gì sự kiện đã đặt chỗ?",
      "“Đặt hai ghế” là một lệnh có thể bị từ chối. Sau khi kiểm tra còn đủ chỗ và chấp nhận, hệ thống mới ghi sự kiện “đã đặt hai ghế”. Nếu khách hủy, ghi thêm lần hủy để giữ lịch sử. Khi nhật ký sự kiện là nguồn chuẩn để dựng lại trạng thái, ta có event sourcing.",
      "Từ cùng lịch sử ấy, ban tổ chức cần số ghế trống còn nhà in cần danh sách in thẻ. Tách cách xử lý lệnh ghi khỏi mô hình phục vụ truy vấn là CQRS. Hai ý tưởng thường đi cùng nhưng có thể dùng riêng. Nếu bảng đọc cập nhật trễ, việc kiểm tra ghế cuối phải diễn ra ở nơi có quyền quyết định và xử lý được hai yêu cầu đồng thời.",
    ],
    en: [
      "How does a reservation request become a fact?",
      "“Reserve two seats” is a command that may be rejected. Only after validation and acceptance does the system record that two seats were reserved. A cancellation adds another fact. When this history is authoritative and reconstructs state, the design uses event sourcing.",
      "Organizers need availability while printers need badge lists. CQRS separates command handling from query models. It often accompanies event sourcing but each can be used independently. If a view lags, the authoritative write path must arbitrate competing claims to the final seat.",
    ],
  },
  "3.8": {
    pages: "45–48",
    vi: [
      "Vì sao một bảng đánh giá lại biến thành ma trận?",
      "Mỗi lần chấm phim tạo một dòng gồm người xem, phim và điểm. Cách này thuận tiện khi thêm đánh giá. Để so hai người theo những phim cả hai đã xem, ta có thể xoay bảng bằng DataFrame sao cho mỗi phim chiếm một cột. Cùng một phim giờ nằm ở cùng vị trí trên mọi dòng, thuận tiện cho phép toán trên vector.",
      "Phần lớn người dùng chỉ xem ít phim nên ma trận có nhiều ô thiếu. Cần giữ ý nghĩa của chúng khi chọn cách biểu diễn thưa. Với thể loại, có thể tạo mỗi thể loại một cột 0 hoặc 1 thay vì gán số thứ tự khiến thuật toán hiểu nhầm có khoảng cách giữa hài và kịch. Chọn cách mã hóa cũng là chọn thông tin mà mô hình có thể học.",
    ],
    en: [
      "Why turn a ratings table into a matrix?",
      "A row per viewer, film and score makes ratings easy to append. To compare viewers on films both rated, pivot the table in a DataFrame so each movie has a column. The same movie now occupies the same vector position for every viewer.",
      "Most viewers rate few films, so preserve the meaning of missing cells in a sparse representation. For genres, binary indicator columns avoid imposing an artificial numerical distance between comedy and drama. Encoding decisions shape what a model can learn.",
    ],
  },

  "4.1": {
    pages: "1–11",
    vi: [
      "Vì sao ghi nối tiếp lại làm việc đọc khó hơn?",
      "Thử làm một cơ sở dữ liệu bằng cách nối mỗi cặp khóa và giá trị vào cuối tệp. Khi giá thay đổi, bạn chỉ cần ghi thêm một dòng. Nhưng muốn đọc giá hiện tại, bạn phải tìm lần xuất hiện cuối cùng của khóa. Một bảng băm trong RAM trỏ tới vị trí mới nhất giúp tra nhanh, với điều kiện đủ bộ nhớ cho các khóa. Nó cũng không cho biết khóa nào nằm ngay sau khóa đang xét.",
      "Giờ hãy sắp xếp trước khi ghi tệp. Cây LSM gom thay đổi trong cấu trúc có thứ tự gọi là memtable và thường ghi thêm nhật ký phục hồi. Khi bộ đệm đầy, hệ thống chuyển nó thành một SSTable bất biến. Vì các khóa đã xếp thứ tự, chỉ mục thưa chỉ cần đánh dấu đầu mỗi khối. Muốn tìm khóa ở giữa hai mốc, ta nhảy tới khối tương ứng rồi tìm bên trong.",
      "Một khóa có thể nằm trong nhiều tệp. Ta kiểm tra dữ liệu mới trước và phải tôn trọng cả dấu xóa. Bloom filter giúp loại nhanh tệp chắc chắn không có khóa. Nếu bộ lọc báo có thể có, vẫn cần tra cứu thật. Khi gộp tệp, hệ thống đọc các luồng đã sắp xếp song song và chỉ bỏ phiên bản khi không còn lượt đọc nào cần đến nó.",
      "Gộp theo kích thước thường gom các tệp cỡ tương đương. Gộp theo tầng sắp các dải khóa để hạn chế chồng lấn trong từng tầng đã sắp. Giảm số tệp phải đọc có thể làm tăng số byte phải ghi lại. Khi đánh giá hệ thống, hãy chạy đủ lâu để công việc gộp nền xuất hiện trong số đo.",
    ],
    en: [
      "Why does appending make reads harder?",
      "Imagine appending each key and value to a file. Changing a price takes one more line. Reading it requires finding the last occurrence of its key. An in-memory hash table can point to the latest position if the keys fit, but it tells you little about neighboring keys.",
      "Now sort before writing a file. An LSM tree collects changes in an ordered memtable, usually backed by a recovery log. Flushing produces an immutable SSTable. Sorted keys allow a sparse index to mark block starts. Jump to the block between two marks and search inside it.",
      "A key can occur in several files. Check newer data first and respect deletion markers. A Bloom filter can rule a file out. A positive still requires a lookup. Compaction merges ordered streams, dropping versions only when they are no longer needed by readers.",
      "Size-tiered compaction combines similarly sized files. Leveled compaction limits range overlap within sorted levels. Reducing lookup work can require more rewriting. Benchmark long enough to include background merging.",
    ],
  },
  "4.2": {
    pages: "11–20",
    vi: [
      "Một cây chỉ cao vài tầng tìm được khóa 251 bằng cách nào?",
      "Mỗi trang bên trong cây B chứa nhiều khóa phân cách và con trỏ. Với khóa 251 trong hình 4-5, từ gốc ta chọn nhánh 200–300, rồi nhánh 250–270. Mỗi lần đọc một trang loại được rất nhiều nhánh. Cây thấp vì một trang có thể chứa hàng trăm con trỏ, khác với cây nhị phân chỉ có hai nhánh.",
      "Khi chèn vào trang đã đầy, cây có thể tách trang và thêm mốc vào trang cha. Nếu máy sập giữa chừng, phần dữ liệu và đường dẫn tới nó có thể không khớp. Một cách bảo vệ là ghi nhật ký trước khi ghi đè trang, rồi phát lại khi phục hồi. Khóa ngắn hạn trên cấu trúc trang còn giúp tránh việc một luồng đọc thấy trang đang tách dở.",
      "Cây B thường sửa trang tại chỗ, còn LSM tạo tệp mới rồi gộp. Cả hai đều có thể ghi nhiều byte hơn ứng dụng yêu cầu. Đừng chỉ so tốc độ ghi trung bình. Hãy đo độ trễ đọc ở phân vị cao khi ghi liên tục, lượng ghi xuống SSD và dung lượng trống cần trong lúc gộp.",
      "Chỉ mục ghép (cửa hàng, ngày) gom các ngày của cùng cửa hàng lại gần nhau. Thêm số tiền vào lá có thể tránh đọc dòng gốc để lấy giá trị này, nhưng mỗi lần sửa tiền phải cập nhật thêm bản sao. Giữ dữ liệu trong RAM giảm truy cập đĩa, còn chi phí duy trì chỉ mục và phục hồi sau sự cố vẫn tồn tại.",
    ],
    en: [
      "How can a shallow tree find key 251?",
      "An internal B-tree page holds separators and child pointers. In Figure 4-5, key 251 follows the 200–300 branch and then 250–270. Each page eliminates many alternatives. Hundreds of child references per page keep the tree shallow.",
      "An insertion into a full page may split it and add a separator to its parent. A crash midway could leave data and pointers inconsistent. A write-ahead log can record changes before pages are overwritten for later recovery. Short-lived page latches protect concurrent operations during structural changes.",
      "B-trees often update pages in place while LSM trees produce and merge files. Both can write more bytes than the application submits. Measure high-percentile read latency under sustained writes, bytes written to SSD and temporary free space during merges.",
      "A composite index on (shop, date) groups dates within each shop. Including the amount can avoid fetching the row for that value but adds maintenance on updates. In-memory storage reduces disk access while leaving index maintenance and recovery concerns.",
    ],
  },
  "4.3": {
    pages: "20–32",
    vi: [
      "Vì sao đọc một tỷ dòng đôi khi chỉ cần vài cột?",
      "Quay lại bảng bán hàng ở chương 3. Thu ngân cần cả dòng của một hóa đơn. Người lập báo cáo chỉ cần ngày, sản phẩm và số tiền nhưng trên rất nhiều dòng. Lưu theo cột cho phép bỏ qua các trường khác. Trong từng nhóm dòng, các cột dùng chung thứ tự để ghép đúng giá trị cùng vị trí.",
      "Trong kho đám mây, danh mục giúp tìm bảng và siêu dữ liệu của nó. Định dạng bảng như Iceberg mô tả tập tệp thuộc một phiên bản. Định dạng tệp như Parquet quy định cách đọc cột bên trong. Bộ máy truy vấn lập kế hoạch và thực thi. Nhờ tách các lớp này, nhiều công cụ có thể đọc cùng dữ liệu nếu cùng hỗ trợ quy ước của bảng.",
      "Nếu một cột lặp lại ít giá trị khác nhau, mỗi giá trị có thể có một dãy bit đánh dấu dòng khớp. Dùng AND để tìm giao và OR để tìm hợp. Sắp xếp thích hợp tạo các đoạn bit giống nhau dễ nén. Khi thực thi, xử lý theo lô giảm chi phí gọi toán tử từng dòng, còn biên dịch truy vấn tạo mã chuyên cho biểu thức đang tính.",
      "Nếu ngày nào cũng tính cùng một tổng, có thể lưu kết quả theo cửa hàng và ngày trong khối dữ liệu. Đánh đổi là chi phí làm mới và mất khả năng trả lời câu hỏi cần chi tiết chưa lưu. Khi dữ liệu đến liên tục, một vùng ghi mới nhỏ có thể được gộp định kỳ vào phần cột đã tối ưu để đọc.",
    ],
    en: [
      "Why can a billion-row scan read only a few columns?",
      "Recall the sales table from Chapter 3. Checkout wants a complete record. A report needs dates, products and amounts over many rows. Column storage can skip unrelated fields. Columns retain matching positions within each row group so values can be combined correctly.",
      "In a cloud warehouse a catalog locates table metadata. A table format such as Iceberg describes files in a snapshot. A file format such as Parquet organizes columns inside files. A query engine plans and executes work. Engines can share data when they support the same table semantics.",
      "For low-cardinality columns, a bitmap per value can mark matching rows. AND intersects matches and OR combines them. Sorting can create long compressible runs. Vectorized execution amortizes operator calls over batches, while query compilation specializes code for expressions.",
      "A cube can precompute recurring totals by shop and day. Refreshes cost work and missing dimensions limit future questions. Continuous writes can land in a smaller buffer and be merged periodically into read-optimized columns.",
    ],
  },
  "4.4": {
    pages: "32–38",
    vi: [
      "Tìm đúng từ và tìm gần nghĩa khác nhau ở đâu?",
      "Tìm khách sạn trong một vùng trên bản đồ cần xét đồng thời kinh độ và vĩ độ. Sắp theo kinh độ trước rồi vĩ độ không biến mọi hình chữ nhật thành một khoảng liên tục. Chỉ mục không gian như R-tree dùng các hình bao để bỏ qua những vùng không giao với vùng cần tìm.",
      "Với văn bản, chỉ mục đảo đi từ từ khóa đến các tài liệu chứa nó. Lưu thêm vị trí giúp kiểm tra cụm từ. Nhưng người tìm “chỗ nghỉ” vẫn có thể quan tâm đến mô tả chỉ ghi “khách sạn”. Mô hình embedding biến truy vấn và tài liệu thành các điểm để so độ gần theo một thước đo đã chọn.",
      "Quét phẳng so truy vấn với mọi vector để lấy mốc chính xác. IVF chia không gian thành cụm rồi chỉ thăm một số cụm. HNSW đi qua đồ thị nhiều tầng, dùng các bước xa ở tầng trên và tìm kỹ hơn ở tầng dưới. Cả hai cách rút ngắn tìm kiếm đều có thể bỏ sót láng giềng thật.",
      "Vector ở đây biểu diễn ý nghĩa của một đối tượng. Vector trong thực thi truy vấn ở bài trước là một lô giá trị được xử lý cùng nhau. Khi thử chỉ mục gần đúng, hãy đo cả độ trễ, bộ nhớ, tỷ lệ tìm lại láng giềng chính xác và đánh giá của người dùng. Mỗi số đo trả lời một câu hỏi riêng.",
    ],
    en: [
      "How does matching words differ from matching meaning?",
      "Finding hotels inside a map region constrains longitude and latitude together. Ordering by longitude then latitude cannot turn every rectangle into one continuous range. Spatial indexes such as R-trees prune bounding regions that cannot intersect the query.",
      "An inverted index maps terms to documents. Positions support phrase checks. Someone seeking a place to stay may want a description mentioning only a hotel. Embeddings represent queries and documents as points compared with a chosen similarity measure.",
      "A flat scan compares every vector to establish an exact baseline. IVF visits selected clusters. HNSW navigates a layered graph, taking longer hops above and refining the search below. Both shortcuts may miss true neighbors.",
      "Here a vector represents an item. In query execution it was a batch of values processed together. Measure latency, memory, recovery of exact neighbors and user relevance separately when evaluating an approximate index.",
    ],
  },
};

import type { Lesson, QuizQuestion, Flashcard } from "./chapter1";
import type { Lang } from "./i18n";
import { terms } from "./terms.ts";

function build(lang: Lang) {
  const t = (en: string, vi: string) => (lang === "vi" ? vi : en);
  const lessons: Lesson[] = [];
  const cards: Flashcard[] = [];
  const questions: QuizQuestion[] = [];
  type Idea = [string, string, string];
  function unit(
    id: string,
    title: string,
    shortTitle: string,
    takeaway: string,
    ideas: Idea[],
    analogy: [string, string],
    example: [string, string, string, string],
    words: string[],
    quiz: [string, string[], number, string],
  ) {
    const [companyContext, badChoice, goodChoice, whyItWorks] = example;
    const [question, options, correctIndex, explanation] = quiz;
    const number = "3." + (lessons.length + 1);
    lessons.push({
      id,
      title,
      shortTitle,
      number,
      accent: "purple",
      diagramId: "models",
      readTime: t("3 min", "3 phút"),
      oneLineTakeaway: takeaway,
      tldr: ideas.map((i) => i[1]),
      everydayAnalogy: {
        title: analogy[0],
        story: analogy[1],
        emoji: "",
        mappings: [{ realWorld: analogy[0], architecture: shortTitle }],
      },
      coreConcepts: ideas.map(([name, summary, concreteExample]) => ({
        name,
        tag: number,
        summary,
        concreteExample,
      })),
      realWorldCase: { companyContext, badChoice, goodChoice, whyItWorks },
      mustRemember: [whyItWorks, explanation],
      commonPitfall: {
        title: t("Check your assumptions", "Kiểm tra giả định"),
        explanation,
      },
    });
    words.forEach((word) => {
      const term = terms.find((row) => row[0] === 3 && row[1] === word)!;
      cards.push({
        id: "c3-" + word,
        lessonId: id,
        topic: shortTitle,
        front:
          t("Which term fits? ", "Điền thuật ngữ phù hợp. ") +
          term[4].replace(new RegExp(word, "i"), "___"),
        back: word + " — " + t(term[3], term[2]),
        memoryHook: term[4],
      });
    });
    questions.push({
      id: id + "-quiz",
      lessonId: id,
      scenario: companyContext,
      question,
      options,
      correctIndex,
      explanation,
    });
  }
  unit(
    "documents",
    t("Relational vs. Document Models", "Mô hình quan hệ và tài liệu"),
    t("Tables and documents", "Bảng và tài liệu"),
    t(
      "Start with the shape of the data you read and update together.",
      "Bắt đầu từ nhóm dữ liệu thường được đọc và cập nhật cùng nhau.",
    ),
    [
      [
        t("Object-relational mismatch", "Độ lệch giữa đối tượng và bảng"),
        t(
          "An application object can nest lists. A relational design often spreads those lists across rows.",
          "Đối tượng có thể chứa danh sách lồng nhau. Khi lưu theo quan hệ, mỗi phần tử thường nằm trên một dòng.",
        ),
        t(
          "A résumé has an array of jobs. In SQL each job can reference a person by ID. An ORM helps assemble objects but still needs a loading strategy.",
          "Hồ sơ chứa mảng việc làm. Trong SQL, mỗi việc tham chiếu mã người. ORM hỗ trợ ghép đối tượng nhưng vẫn cần chiến lược tải dữ liệu.",
        ),
      ],
      [
        t("Locality and schema", "Tính cục bộ và lược đồ"),
        t(
          "Embedding helps when one bounded tree is usually fetched as a unit.",
          "Nhúng dữ liệu hữu ích khi thường đọc trọn một cây có kích thước giới hạn.",
        ),
        t(
          "Old JSON documents may omit a field. Readers need defaults or a migration. SQL can also store nested JSON.",
          "Tài liệu JSON cũ có thể thiếu trường. Cần giá trị mặc định khi đọc hoặc chuyển đổi dữ liệu. SQL cũng hỗ trợ lưu JSON.",
        ),
      ],
    ],
    [
      t("A folder of certificates", "Tập hồ sơ"),
      t(
        "Keeping personal certificates together makes one folder easy to retrieve. A shared register is better for looking up everyone with a qualification.",
        "Kẹp chứng chỉ theo người giúp lấy nhanh một hồ sơ. Sổ chung thuận tiện hơn khi tìm mọi người có cùng bằng cấp.",
      ),
    ],
    [
      t(
        "A recruiter reads complete profiles.",
        "Nhà tuyển dụng thường xem toàn bộ hồ sơ.",
      ),
      t("Request each job separately.", "Gửi yêu cầu riêng cho từng việc."),
      t(
        "Read a bounded document or fetch jobs in one join.",
        "Đọc tài liệu gọn hoặc nối các việc trong một truy vấn.",
      ),
      t(
        "Both reduce network round trips.",
        "Cả hai đều giảm số lượt gọi qua mạng.",
      ),
    ],
    ["document", "schema"],
    [
      t(
        "Which change weakens the case for embedding?",
        "Thay đổi nào khiến việc nhúng kém phù hợp?",
      ),
      [
        t("One more name field", "Thêm trường tên"),
        t(
          "Shared employers change names often",
          "Nhiều người chung công ty và công ty hay đổi tên",
        ),
        t("Profiles are read together", "Hồ sơ được đọc trọn"),
      ],
      1,
      t(
        "Shared, mutable facts are expensive to maintain in many copies.",
        "Dữ kiện chung hay thay đổi rất tốn công cập nhật ở nhiều bản sao.",
      ),
    ],
  );

  unit(
    "relationships",
    t(
      "Normalization, Joins and Relationships",
      "Chuẩn hóa, phép nối và quan hệ",
    ),
    t("Keys and joins", "Khóa và phép nối"),
    t(
      "A stable identifier separates the identity of an entity from its changing description.",
      "Mã ổn định giúp tách danh tính thực thể khỏi mô tả có thể thay đổi.",
    ),
    [
      [
        t("Many-to-one", "Nhiều–một"),
        t(
          "Normalization stores a shared fact once. A join combines matching records when reading.",
          "Chuẩn hóa lưu dữ kiện chung ở một nơi. Phép nối ghép bản ghi tương ứng khi đọc.",
        ),
        t(
          "Many profiles point to one city. Rename it once in Cities. Duplicating its label speeds some reads but requires propagating corrections.",
          "Nhiều hồ sơ trỏ đến một thành phố. Chỉ cần đổi tên một lần trong bảng Cities. Chép tên vào hồ sơ có thể tăng tốc đọc nhưng cần đồng bộ thay đổi.",
        ),
      ],
      [
        t("Many-to-many", "Nhiều–nhiều"),
        t(
          "A relationship can carry its own attributes.",
          "Bản thân quan hệ có thể mang thuộc tính.",
        ),
        t(
          "Enrollment(student_id, course_id, grade) stores one row per student and course. Index both access directions as needed.",
          "Enrollment(student_id, course_id, grade) lưu mỗi cặp sinh viên và môn học một dòng. Tạo chỉ mục theo các chiều tra cứu cần thiết.",
        ),
      ],
    ],
    [
      t("Library cards", "Thẻ thư viện"),
      t(
        "A loan slip links a reader and a book and records the return date.",
        "Phiếu mượn liên kết bạn đọc với cuốn sách và ghi ngày trả.",
      ),
    ],
    [
      t(
        "Students take several courses with shared instructors.",
        "Sinh viên đăng ký nhiều môn có chung giảng viên.",
      ),
      t(
        "Copy every roster into every profile.",
        "Chép danh sách lớp vào từng hồ sơ.",
      ),
      t("Store enrollments and join by ID.", "Lưu đăng ký và nối theo mã."),
      t(
        "The same rows support lookups by student and by course.",
        "Cùng dữ liệu trả lời được ai học môn nào và lớp có những ai.",
      ),
    ],
    ["normalization", "join"],
    [
      t(
        "Where should a grade for a course go?",
        "Điểm của một sinh viên cho một môn nằm ở đâu?",
      ),
      ["Student", "Course", "Enrollment"],
      2,
      t(
        "The grade depends on the pair. Include an attempt ID for retakes.",
        "Điểm phụ thuộc vào cả cặp. Thêm mã lần học nếu cho phép học lại.",
      ),
    ],
  );

  unit(
    "analytics-schema",
    t("Stars and Snowflakes in Analytics", "Lược đồ sao và bông tuyết"),
    t("Analytical schemas", "Lược đồ phân tích"),
    t(
      "Decide exactly what one fact row represents before adding dimensions.",
      "Xác định chính xác một dòng sự kiện đại diện cho điều gì trước khi thêm các chiều.",
    ),
    [
      [
        "Star schema",
        t(
          "A fact table links measurements directly to descriptive dimensions.",
          "Bảng sự kiện nối thẳng số đo với các bảng chiều mô tả.",
        ),
        t(
          "Each sale line holds product_id, date_id, quantity and amount. Group amount by the category stored on Product.",
          "Mỗi dòng hàng lưu mã sản phẩm, mã ngày, số lượng và thành tiền. Nhóm doanh thu theo danh mục trong Product.",
        ),
      ],
      [
        "Snowflake schema",
        t(
          "Normalizing a dimension into related tables reduces duplication and adds joins.",
          "Chuẩn hóa bảng chiều thành các bảng liên quan giúp giảm lặp và tăng số phép nối.",
        ),
        t(
          "Product points to Category. To preserve history after a product changes category, reference a versioned product row.",
          "Product trỏ tới Category. Để giữ lịch sử khi đổi danh mục, tham chiếu phiên bản sản phẩm tại thời điểm bán.",
        ),
      ],
    ],
    [
      t("Receipt lines", "Dòng hóa đơn"),
      t(
        "A receipt has several lines but only one total. Adding that total once per item inflates sales.",
        "Một hóa đơn có nhiều dòng nhưng chỉ một tổng tiền. Cộng lại tổng đó ở mỗi dòng làm tăng sai doanh thu.",
      ),
    ],
    [
      t(
        "A shop compares revenue by category.",
        "Cửa hàng so sánh doanh thu theo danh mục.",
      ),
      t(
        "Join each sale to every product tag before summing.",
        "Nối mỗi dòng bán với mọi nhãn rồi cộng.",
      ),
      t(
        "Aggregate at the intended grain and check join cardinality.",
        "Tổng hợp đúng mức chi tiết và kiểm tra số bản ghi khớp.",
      ),
      t(
        "Multiple matches can multiply a measure.",
        "Nhiều bản ghi khớp có thể nhân số đo lên.",
      ),
    ],
    ["fact table", "dimension"],
    [
      t("Which design is a snowflake?", "Thiết kế nào là bông tuyết?"),
      [
        "Sale → Product → Category",
        "Sale → Product(category_name)",
        "Sale(amount)",
      ],
      0,
      t(
        "The hierarchy of dimensions distinguishes a snowflake.",
        "Bông tuyết tách các cấp của chiều thành bảng liên kết.",
      ),
    ],
  );

  unit(
    "property-graph",
    t("Property Graphs, Cypher and SQL", "Đồ thị thuộc tính, Cypher và SQL"),
    t("Graph traversal", "Duyệt đồ thị"),
    t(
      "Graphs make variable-length paths explicit. SQL can traverse them with recursion.",
      "Đồ thị biểu diễn đường đi có độ dài thay đổi. SQL có thể duyệt bằng đệ quy.",
    ),
    [
      [
        "Property graph",
        t(
          "Vertices represent entities. Typed directed edges connect them. Both can hold properties.",
          "Đỉnh biểu diễn thực thể. Cạnh có hướng và kiểu liên kết chúng. Cả hai có thể chứa thuộc tính.",
        ),
        t(
          "An edge from Mai to Linh can carry FOLLOWS and a since date. It does not imply Linh follows Mai.",
          "Cạnh từ Mai tới Linh mang kiểu FOLLOWS và ngày bắt đầu. Không suy ra Linh theo dõi Mai.",
        ),
      ],
      [
        "Cypher / SQL",
        t(
          "Cypher matches a path pattern. A recursive SQL query extends an initial result by repeatedly joining edges.",
          "Cypher khớp mẫu đường đi. SQL đệ quy mở rộng kết quả ban đầu bằng cách nối cạnh nhiều lần.",
        ),
        t(
          "MATCH (a:Person {name:'Mai'})-[:FOLLOWS*1..2]->(b) RETURN DISTINCT b finds people within two hops. In SQL use WITH RECURSIVE with a depth bound or visited set.",
          "MATCH (a:Person {name:'Mai'})-[:FOLLOWS*1..2]->(b) RETURN DISTINCT b tìm người cách tối đa hai cạnh. SQL dùng WITH RECURSIVE với giới hạn độ sâu hoặc tập đã thăm.",
        ),
      ],
    ],
    [
      t("Metro map", "Bản đồ tàu điện"),
      t(
        "To find reachable stations, follow connections from the current station.",
        "Để tìm các ga đi tới được, lần theo tuyến từ ga hiện tại.",
      ),
    ],
    [
      t("A follow graph contains a cycle.", "Đồ thị theo dõi có chu trình."),
      t("Expand paths forever.", "Mở rộng đường đi vô hạn."),
      t(
        "Bound depth or track visited vertices for reachability.",
        "Giới hạn độ sâu hoặc theo dõi đỉnh đã thăm khi tìm đỉnh tới được.",
      ),
      t(
        "A finite graph may have infinitely many walks.",
        "Đồ thị hữu hạn vẫn có thể có vô số hành trình lặp cạnh.",
      ),
    ],
    ["vertex", "edge"],
    [
      t(
        "What prevents an unbounded recursive walk?",
        "Cách nào chặn đệ quy vô hạn?",
      ),
      ["ORDER BY", "Depth ≤ 3", "COUNT(*)"],
      1,
      t(
        "Apply the bound inside the recursive step. Sorting the final result cannot stop expansion.",
        "Áp dụng giới hạn ngay trong bước đệ quy. Sắp xếp kết quả cuối không dừng được quá trình mở rộng.",
      ),
    ],
  );
  unit(
    "triples",
    "RDF, SPARQL & Datalog",
    "RDF & Datalog",
    t(
      "Graph patterns find matching facts. Recursive rules derive new relationships from existing facts.",
      "Mẫu đồ thị tìm dữ kiện khớp. Quy tắc đệ quy suy ra quan hệ mới từ dữ kiện đã có.",
    ),
    [
      [
        "RDF / SPARQL",
        t(
          "A triple has a subject, predicate and object. SPARQL joins patterns through shared variables.",
          "Bộ ba gồm chủ thể, vị từ và đối tượng. SPARQL nối mẫu qua biến chung.",
        ),
        t(
          "With a declared namespace, SELECT ?p WHERE { ?p :livesIn ?city . ?city :in :Vietnam } returns people linked to a city in Vietnam.",
          "Khi đã khai báo không gian tên, SELECT ?p WHERE { ?p :livesIn ?city . ?city :in :Vietnam } tìm người sống tại thành phố thuộc Việt Nam.",
        ),
      ],
      [
        "Datalog",
        t(
          "A base rule starts the result. Apply recursive rules until no new facts appear.",
          "Quy tắc cơ sở tạo kết quả đầu tiên. Áp dụng quy tắc đệ quy đến khi không còn dữ kiện mới.",
        ),
        "inside(X,Y) :- part(X,Y).   inside(X,Z) :- part(X,Y), inside(Y,Z).",
      ],
    ],
    [
      t("Postal addresses", "Địa chỉ thư"),
      t(
        "A street lies in a city and that city in a country. You can infer the country of the street.",
        "Phố thuộc thành phố, thành phố thuộc quốc gia. Có thể suy ra quốc gia của phố.",
      ),
    ],
    [
      t(
        "Regions contain other regions at arbitrary depth.",
        "Các vùng chứa vùng con với số cấp tùy ý.",
      ),
      t("Hardcode two levels.", "Cố định hai cấp."),
      t(
        "Use recursive rules or a SPARQL property path such as :partOf+.",
        "Dùng quy tắc đệ quy hoặc đường dẫn SPARQL như :partOf+.",
      ),
      t(
        "The same rule covers different depths.",
        "Một quy tắc bao phủ nhiều độ sâu.",
      ),
    ],
    ["triple", "recursion"],
    [
      t(
        "What seeds the recursive calculation?",
        "Điều gì khởi tạo phép tính đệ quy?",
      ),
      [
        t("A direct containment fact", "Một dữ kiện chứa trực tiếp"),
        "LIMIT",
        "ORDER BY",
      ],
      0,
      t(
        "Without a base case these rules derive no facts.",
        "Thiếu trường hợp cơ sở, các quy tắc này không suy ra dữ kiện nào.",
      ),
    ],
  );

  unit(
    "graphql",
    "GraphQL",
    "GraphQL",
    t(
      "A typed API schema lets clients request specific fields independently of storage layout.",
      "Lược đồ API có kiểu cho phép ứng dụng chọn trường độc lập với cách lưu trữ.",
    ),
    [
      [
        "Selection set",
        t(
          "The query describes the nested shape of the response.",
          "Truy vấn mô tả cấu trúc lồng nhau của phản hồi.",
        ),
        "{ book(id: 7) { title author { name } } }",
      ],
      [
        "Resolver",
        t(
          "A resolver obtains a field from a database, cache or service.",
          "Hàm phân giải lấy giá trị trường từ cơ sở dữ liệu, bộ nhớ đệm hoặc dịch vụ.",
        ),
        t(
          "Fetch all distinct author IDs in one batch, then match each author to the books in this request.",
          "Tải các mã tác giả khác nhau trong một lô rồi ghép tác giả vào sách của yêu cầu hiện tại.",
        ),
      ],
    ],
    [
      t("An order form", "Phiếu đặt hàng"),
      t(
        "Tick the fields you need. The supplier chooses where to obtain them.",
        "Đánh dấu các trường cần lấy. Nhà cung cấp quyết định lấy ở đâu.",
      ),
    ],
    [
      t(
        "One page lists 20 books and their authors.",
        "Một trang liệt kê 20 sách và tác giả.",
      ),
      t(
        "Fetch authors separately for every book.",
        "Tải riêng tác giả cho từng sách.",
      ),
      t(
        "Batch author lookups and enforce field permissions.",
        "Gom truy vấn tác giả và kiểm tra quyền theo trường.",
      ),
      t(
        "One API request can trigger many backend calls.",
        "Một yêu cầu API có thể kích hoạt nhiều lượt gọi phía sau.",
      ),
    ],
    ["resolver", "query"],
    [
      t(
        "How many database reads for one list plus one per book?",
        "Một lần đọc danh sách rồi một lần mỗi sách là mấy lượt?",
      ),
      ["1", "20", "21"],
      2,
      t(
        "The N+1 pattern comes from resolving each item independently. GraphQL works with relational stores too.",
        "Mẫu N+1 do phân giải riêng từng phần tử. GraphQL dùng được cả với kho quan hệ.",
      ),
    ],
  );

  unit(
    "events",
    "Event Sourcing & CQRS",
    "Event Sourcing & CQRS",
    t(
      "Event sourcing stores changes as facts. CQRS separates the models used for commands and queries.",
      "Event sourcing lưu thay đổi dưới dạng sự kiện. CQRS tách mô hình xử lý lệnh và mô hình truy vấn.",
    ),
    [
      [
        "Event sourcing",
        t(
          "Reconstruct state by replaying events in order for an entity.",
          "Dựng lại trạng thái bằng cách phát lại sự kiện đúng thứ tự của thực thể.",
        ),
        t(
          "An account receives 100 and spends 30. A correction adds a compensating event to the history.",
          "Tài khoản nhận 100 rồi chi 30. Khi sửa sai, ghi thêm sự kiện bù vào lịch sử.",
        ),
      ],
      [
        "CQRS",
        t(
          "Commands validate proposed changes. Queries read a representation tailored to the screen.",
          "Lệnh kiểm tra thay đổi đề xuất. Truy vấn đọc dữ liệu tổ chức phù hợp với màn hình.",
        ),
        t(
          "A balance projection may lag behind deposits. CQRS can also use a conventional mutable write model.",
          "Bảng số dư có thể cập nhật chậm hơn giao dịch nạp. CQRS cũng có thể dùng mô hình ghi cập nhật trực tiếp.",
        ),
      ],
    ],
    [
      t("Bank statement", "Sao kê"),
      t(
        "The running balance summarizes the entries recorded so far.",
        "Số dư hiện tại tổng hợp những giao dịch đã ghi.",
      ),
    ],
    [
      t(
        "A transfer arrives twice at a consumer.",
        "Bên nhận nhận cùng sự kiện chuyển tiền hai lần.",
      ),
      t("Apply every delivery blindly.", "Cộng mọi lần nhận."),
      t(
        "Store the event ID atomically with the balance update.",
        "Lưu mã sự kiện cùng giao dịch cập nhật số dư.",
      ),
      t(
        "Replay needs a way to distinguish duplicates from separate payments.",
        "Phát lại cần phân biệt bản trùng với giao dịch độc lập.",
      ),
    ],
    ["event sourcing", "projection"],
    [
      t(
        "What identifies a duplicate delivery?",
        "Dựa vào đâu nhận biết bản gửi lặp?",
      ),
      [
        t("Same amount", "Cùng số tiền"),
        t("Same unique event ID", "Cùng mã sự kiện duy nhất"),
        t("Same day", "Cùng ngày"),
      ],
      1,
      t(
        "Two legitimate payments can have equal amounts on the same day.",
        "Hai giao dịch hợp lệ có thể cùng số tiền trong một ngày.",
      ),
    ],
  );

  unit(
    "arrays",
    t("DataFrames, Matrices and Arrays", "DataFrame, ma trận và mảng"),
    t("DataFrames and arrays", "DataFrame và mảng"),
    t(
      "Use labels to align business records and explicit axes to organize numerical computation.",
      "Dùng nhãn để ghép dữ liệu nghiệp vụ và trục rõ ràng để tổ chức tính toán số.",
    ),
    [
      [
        "DataFrame",
        t(
          "A DataFrame organizes rows and named columns with potentially different types.",
          "DataFrame tổ chức dòng và cột có tên, mỗi cột có thể có kiểu khác nhau.",
        ),
        t(
          "Group sales by store and sum amounts. Check how the library treats missing values and index labels.",
          "Nhóm doanh số theo cửa hàng rồi tính tổng. Kiểm tra cách thư viện xử lý giá trị thiếu và nhãn chỉ mục.",
        ),
      ],
      [
        t("Matrices and arrays", "Ma trận và mảng"),
        t(
          "A matrix has two axes. Arrays can represent more dimensions such as store, day and product.",
          "Ma trận có hai trục. Mảng có thể có nhiều chiều như cửa hàng, ngày và sản phẩm.",
        ),
        t(
          "For a stores × products quantity matrix Q and matching price vector p, Q @ p gives revenue per store.",
          "Với ma trận số lượng Q theo cửa hàng × sản phẩm và vector giá p cùng thứ tự, Q @ p cho doanh thu mỗi cửa hàng.",
        ),
      ],
    ],
    [
      t("A seating chart", "Sơ đồ chỗ ngồi"),
      t(
        "A row and a seat number identify a position. Names tell you who occupies it.",
        "Số hàng và ghế xác định vị trí. Tên cho biết ai ngồi đó.",
      ),
    ],
    [
      t(
        "Sales and prices arrive in different product orders.",
        "Số lượng và giá đến theo thứ tự sản phẩm khác nhau.",
      ),
      t("Multiply by position immediately.", "Nhân theo vị trí ngay."),
      t("Align by product ID first.", "Ghép theo mã sản phẩm trước."),
      t(
        "Matching shapes alone cannot establish semantic alignment.",
        "Cùng kích thước chưa đảm bảo đúng ý nghĩa từng vị trí.",
      ),
    ],
    ["dataframe", "matrix"],
    [
      t(
        "What must match the column order of Q?",
        "Thứ tự nào phải khớp với các cột của Q?",
      ),
      [
        t("Product order in p", "Thứ tự sản phẩm trong p"),
        t("Store names", "Tên cửa hàng"),
        t("Row count", "Số hàng"),
      ],
      0,
      t(
        "Swapped prices can yield a plausible but wrong total.",
        "Đảo giá có thể cho tổng tiền hợp lý nhưng sai.",
      ),
    ],
  );
  return { lessons, cards, questions };
}
export const chapter3 = { en: build("en"), vi: build("vi") };

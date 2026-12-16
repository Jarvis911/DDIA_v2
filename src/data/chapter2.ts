import type { Flashcard, Lesson, QuizQuestion } from "./chapter1";
import type { Lang } from "./i18n";

// Keep identifiers and option order stable when the reader switches languages.
function createChapter(lang: Lang) {
  const tr = (en: string, vi: string) => (lang === "vi" ? vi : en);
  const lessons: Lesson[] = [];
  const cards: Flashcard[] = [];
  const questions: QuizQuestion[] = [];

  function add(
    id: string,
    accent: Lesson["accent"],
    shortTitle: string,
    title: string,
    takeaway: string,
    summary: string[],
    [emoji, analogy, story, object, meaning]: [
      string,
      string,
      string,
      string,
      string,
    ],
    ideas: [name: string, tag: string, summary: string, example: string][],
    [companyContext, badChoice, goodChoice, whyItWorks]: [
      string,
      string,
      string,
      string,
    ],
    remember: string[],
    [pitfall, explanation]: [string, string],
    prompts: [front: string, back: string, hook: string][],
    quiz: [
      scenario: string,
      question: string,
      options: string[],
      answer: number,
      explanation: string,
    ][],
  ) {
    lessons.push({
      id,
      accent,
      shortTitle,
      title,
      number: "2." + (lessons.length + 1),
      readTime: tr("3 min", "3 phút"),
      diagramId: "requirements",
      oneLineTakeaway: takeaway,
      tldr: summary,
      everydayAnalogy: {
        emoji,
        title: analogy,
        story,
        mappings: [{ realWorld: object, architecture: meaning }],
      },
      coreConcepts: ideas.map(([name, tag, summary, concreteExample]) => ({
        name,
        tag,
        summary,
        concreteExample,
      })),
      realWorldCase: { companyContext, badChoice, goodChoice, whyItWorks },
      mustRemember: remember,
      commonPitfall: { title: pitfall, explanation },
    });
    prompts.forEach(([front, back, memoryHook], i) =>
      cards.push({
        id: id + "-card-" + i,
        lessonId: id,
        topic: shortTitle,
        front,
        back,
        memoryHook,
      }),
    );
    quiz.forEach(
      ([scenario, question, options, correctIndex, explanation], i) =>
        questions.push({
          id: id + "-q-" + i,
          lessonId: id,
          scenario,
          question,
          options,
          correctIndex,
          explanation,
        }),
    );
  }

  add(
    "timeline",
    "blue",
    tr("Home timelines", "Bảng tin mạng xã hội"),
    tr("Building a Home Timeline", "Thiết kế bảng tin cá nhân"),
    tr(
      "A timeline combines the latest posts from people you follow. You can pay the cost of assembling it when someone publishes or when a reader opens the feed.",
      "Bảng tin tập hợp bài viết mới từ những người bạn theo dõi. Có thể ghép bảng tin khi tác giả đăng bài hoặc khi người đọc mở ứng dụng.",
    ),
    [
      tr(
        "Store users, posts and follows separately. A follow links a reader to an author in one direction.",
        "Lưu người dùng, bài viết và quan hệ theo dõi riêng. Quan hệ này có hướng từ người đọc đến tác giả.",
      ),
      tr(
        "On read, fetch recent posts for followed authors, merge by time, then take the newest 20.",
        "Khi đọc, lấy bài mới của các tác giả được theo dõi, ghép theo thời gian rồi chọn 20 bài gần nhất.",
      ),
      tr(
        "On write, append a post ID to each follower’s cached timeline. One popular author can trigger millions of writes.",
        "Khi ghi, thêm mã bài vào bảng tin lưu sẵn của từng người theo dõi. Một tác giả nổi tiếng có thể tạo ra hàng triệu lượt ghi.",
      ),
    ],
    [
      "📰",
      tr("Newsstand or delivery?", "Sạp báo hay giao tận nhà?"),
      tr(
        "At a newsstand you assemble your own reading list. A delivery service sorts bundles in advance but may visit homes where nobody reads today.",
        "Ở sạp báo, bạn tự chọn từng tờ. Dịch vụ giao báo soạn sẵn cho bạn nhưng có thể vẫn giao đến nhà không có người đọc hôm nay.",
      ),
      tr("Prepared bundle", "Báo soạn sẵn"),
      tr("Materialized timeline", "Bảng tin dựng sẵn"),
    ],
    [
      [
        tr("Model the relationships", "Mô hình hóa quan hệ"),
        "Users · Posts · Follows",
        tr(
          "Use Users(id), Posts(id, author_id, time) and Follows(reader_id, author_id). Join the reader’s follows to posts by author_id.",
          "Dùng Users(id), Posts(id, author_id, time) và Follows(reader_id, author_id). Nối các lượt theo dõi của người đọc với bài viết qua author_id.",
        ),
        tr(
          "Follows(7, 3) makes posts by user 3 eligible for user 7. It says nothing about the reverse direction.",
          "Follows(7, 3) cho phép người 7 xem bài của người 3 trên bảng tin. Chiều ngược lại chưa được xác định.",
        ),
      ],
      [
        tr("Materialize and update", "Dựng sẵn và cập nhật"),
        "Fan-out on write",
        tr(
          "Keep a bounded list of recent post IDs per reader. Workers update lists asynchronously and deduplicate retries by post ID.",
          "Mỗi người đọc có danh sách mã bài gần nhất với độ dài giới hạn. Tiến trình nền cập nhật bất đồng bộ và loại bản trùng theo mã bài.",
        ),
        tr(
          "If an author deletes a post, hide it on read while cached IDs are being removed.",
          "Khi tác giả xóa bài, ẩn bài lúc đọc trong khi hệ thống dọn mã bài trong bộ nhớ đệm.",
        ),
      ],
    ],
    [
      tr(
        "A celebrity posts during a live show",
        "Người nổi tiếng đăng bài trong buổi phát trực tiếp",
      ),
      tr(
        "Require every follower’s timeline to update before acknowledging the post.",
        "Đợi cập nhật mọi bảng tin mới xác nhận đăng bài.",
      ),
      tr(
        "Store the post once. Merge high-fan-out authors into precomputed feeds when readers return.",
        "Lưu bài một lần. Khi người đọc quay lại, ghép bài của tác giả có nhiều người theo dõi vào bảng tin đã dựng.",
      ),
      tr(
        "A hybrid reduces write spikes but adds work on reads. Measure both under realistic follower distributions.",
        "Cách kết hợp giảm đột biến ghi nhưng tăng việc khi đọc. Hãy đo cả hai với phân bố người theo dõi sát thực tế.",
      ),
    ],
    [
      tr(
        "Timeline writes per second ≈ posts/s × mean recipients per post.",
        "Số lượt ghi bảng tin mỗi giây ≈ số bài/giây × số người nhận trung bình mỗi bài.",
      ),
      tr(
        "Include the busiest authors in tests.",
        "Đưa các tác giả đông người theo dõi nhất vào thử nghiệm.",
      ),
    ],
    [
      tr("Averages hide bursts", "Trung bình che khuất đột biến"),
      tr(
        "The mean follower count per user differs from the mean audience per post if authors publish at different rates.",
        "Số người theo dõi trung bình mỗi tài khoản khác số người nhận trung bình mỗi bài khi tần suất đăng khác nhau.",
      ),
    ],
    [
      [
        tr("What is fan-out on read?", "Fan-out khi đọc là gì?"),
        tr(
          "Collect and merge posts across followed authors when a reader opens the feed.",
          "Lấy và ghép bài từ các tác giả được theo dõi khi người đọc mở bảng tin.",
        ),
        tr("Pick at the newsstand", "Chọn ở sạp báo"),
      ],
      [
        tr("What is a materialized timeline?", "Bảng tin dựng sẵn là gì?"),
        tr(
          "A stored view of eligible posts maintained as inputs change.",
          "Danh sách bài phù hợp được lưu và cập nhật khi dữ liệu đầu vào thay đổi.",
        ),
        tr("Ready for delivery", "Sẵn sàng giao"),
      ],
    ],
    [
      [
        tr(
          "An author with 2 million followers rarely posts. Only 5% read daily.",
          "Tác giả có 2 triệu người theo dõi, ít đăng bài và chỉ 5% người theo dõi đọc hằng ngày.",
        ),
        tr(
          "Which option avoids writing to inactive readers?",
          "Cách nào tránh ghi cho người đọc không hoạt động?",
        ),
        [
          tr("Push to every inbox", "Đẩy đến mọi hộp thư"),
          tr("Merge this author on read", "Ghép bài của tác giả này khi đọc"),
          tr("Increase every inbox size", "Tăng kích thước mọi hộp thư"),
        ],
        1,
        tr(
          "Merging on demand spends work only on active readers.",
          "Ghép theo nhu cầu chỉ tốn công khi có người đọc.",
        ),
      ],
    ],
  );

  add(
    "latency",
    "purple",
    tr("Describing performance", "Đo hiệu năng"),
    tr("Measuring Performance", "Đo hiệu năng hệ thống"),
    tr(
      "Sort response times to see what the slowest users experience.",
      "Sắp xếp thời gian phản hồi để thấy trải nghiệm của nhóm chờ lâu nhất.",
    ),
    [
      tr(
        "Measure end to end, including queueing.",
        "Đo từ đầu đến cuối, kể cả thời gian xếp hàng.",
      ),
      tr(
        "Compare p50, p95 and p99 at the same load.",
        "So sánh p50, p95 và p99 ở cùng mức tải.",
      ),
    ],
    [
      "🛒",
      tr("Checkout lines", "Quầy tính tiền"),
      tr(
        "Scanning takes 20 seconds, but you spend five minutes in line. Both contribute to your wait.",
        "Quét mã mất 20 giây, nhưng bạn đã xếp hàng năm phút. Cả hai đều tính vào thời gian chờ.",
      ),
      tr("Line plus scanning", "Xếp hàng và quét mã"),
      tr("Response time", "Thời gian phản hồi"),
    ],
    [
      [
        tr("Latency and response time", "Độ trễ và thời gian phản hồi"),
        "Performance",
        tr(
          "Name the boundaries of a latency measurement. Here, waiting latency is the delay before processing starts. Client response time also includes service and network time.",
          "Cần nêu rõ mốc đo độ trễ. Ở đây, độ trễ chờ là thời gian trước khi bắt đầu xử lý. Thời gian phản hồi phía khách còn gồm xử lý và truyền mạng.",
        ),
        tr(
          "A timeline request spends 40 ms queued, 20 ms executing and 10 ms on the network. The reader waits 70 ms.",
          "Yêu cầu bảng tin chờ 40 ms, xử lý 20 ms và truyền mạng 10 ms. Người đọc chờ tổng cộng 70 ms.",
        ),
      ],
      [
        tr(
          "Mean, median and service commitments",
          "Trung bình, trung vị và cam kết dịch vụ",
        ),
        "SLA · SLO",
        tr(
          "The mean is the sum divided by the count. The median is the middle value. An SLO sets a measurable target. An SLA is an agreement that may specify remedies for missing it.",
          "Trung bình bằng tổng chia số mẫu. Trung vị nằm giữa dãy đã sắp xếp. SLO là mục tiêu đo được. SLA là thỏa thuận có thể quy định cách bồi hoàn nếu không đạt.",
        ),
        tr(
          "For 10, 10 and 280 ms the mean is 100 ms and the median 10 ms. A monthly p99 target also needs a population, a timeout policy and a measurement point.",
          "Với 10, 10 và 280 ms, trung bình là 100 ms và trung vị là 10 ms. Mục tiêu p99 theo tháng cần xác định tập yêu cầu, cách tính lượt hết hạn và điểm đo.",
        ),
      ],
      [
        tr("Nearest rank", "Phương pháp thứ hạng gần nhất"),
        "p99",
        tr(
          "Sort N durations ascending. For percentile p use position ceil(p × N / 100), starting at one.",
          "Xếp N thời gian theo thứ tự tăng dần. Phân vị p lấy vị trí làm tròn lên của p × N / 100, đếm từ 1.",
        ),
        tr(
          "98 requests take 80 ms and two take 900 ms. p95 is 80 ms, p99 is 900 ms.",
          "98 lượt mất 80 ms và hai lượt mất 900 ms. p95 là 80 ms, p99 là 900 ms.",
        ),
      ],
      [
        tr("Tail amplification", "Khuếch đại độ trễ đuôi"),
        "Fan-out",
        tr(
          "A page waiting for every parallel call finishes with the slowest one.",
          "Trang đợi tất cả lời gọi song song sẽ hoàn thành khi lời gọi chậm nhất kết thúc.",
        ),
        tr(
          "With 20 independent calls each 1% likely to be slow, the page is slow with probability 1 − 0.99²⁰ ≈ 18.2%.",
          "Với 20 lời gọi độc lập, mỗi lời có 1% khả năng chậm, xác suất trang chậm là 1 − 0,99²⁰ ≈ 18,2%.",
        ),
      ],
    ],
    [
      tr("Product page", "Trang sản phẩm"),
      tr(
        "Block checkout until every recommendation is ready.",
        "Chờ đủ gợi ý mới cho thanh toán.",
      ),
      tr(
        "Give recommendations a deadline and render the cart independently.",
        "Đặt hạn chờ gợi ý và hiển thị giỏ hàng độc lập.",
      ),
      tr(
        "Optional content leaves the critical path.",
        "Nội dung tùy chọn không còn làm chậm thao tác chính.",
      ),
    ],
    [
      tr(
        "p99 is a threshold, not the mean of the slowest 1%.",
        "p99 là ngưỡng phân vị, không phải trung bình của 1% chậm nhất.",
      ),
      tr(
        "Track timeouts separately if they have no duration.",
        "Theo dõi riêng lượt hết hạn nếu thiếu số đo thời gian.",
      ),
    ],
    [
      tr("Averaging percentiles", "Lấy trung bình phân vị"),
      tr(
        "Merge compatible histograms or raw observations before calculating a global p99.",
        "Gộp các biểu đồ tần suất cùng khoảng chia hoặc mẫu gốc trước khi tính p99 chung.",
      ),
    ],
    [
      [
        tr(
          "Which rank gives p95 of 200 samples?",
          "p95 của 200 mẫu nằm ở đâu?",
        ),
        tr("The 190th shortest duration.", "Vị trí 190 theo thứ tự tăng dần."),
        "0.95 × 200",
      ],
      [
        tr(
          "What determines the wait for parallel calls?",
          "Điều gì quyết định thời gian chờ các lời gọi song song?",
        ),
        tr(
          "The slowest required call, if all start together.",
          "Lời gọi bắt buộc chậm nhất nếu bắt đầu cùng lúc.",
        ),
        "max(t₁, …, tₙ)",
      ],
    ],
    [
      [
        tr(
          "990 of 1,000 requests take 40 ms. The rest take 2 s.",
          "990 trong 1.000 lượt mất 40 ms. Các lượt khác mất 2 giây.",
        ),
        tr(
          "What is nearest-rank p99?",
          "p99 theo thứ hạng gần nhất là bao nhiêu?",
        ),
        ["2 s", "59.6 ms", "40 ms"],
        2,
        tr(
          "Rank 990 is still fast. p99.9 reveals the tail.",
          "Vị trí 990 vẫn nhanh. p99,9 mới cho thấy nhóm chậm.",
        ),
      ],
      [
        tr(
          "Two regions serve different traffic volumes.",
          "Hai vùng có lưu lượng khác nhau.",
        ),
        tr(
          "How do you estimate global p95?",
          "Ước tính p95 toàn hệ thống thế nào?",
        ),
        [
          tr("Merge compatible histograms", "Gộp biểu đồ cùng khoảng chia"),
          tr("Average both p95s", "Trung bình hai p95"),
          tr("Take the larger p95", "Lấy p95 lớn hơn"),
        ],
        0,
        tr(
          "The combined distribution preserves request counts at each latency.",
          "Phân bố gộp giữ số yêu cầu theo từng khoảng độ trễ.",
        ),
      ],
    ],
  );
  add(
    "reliability",
    "blue",
    tr("Reliability & fault tolerance", "Độ tin cậy và chịu lỗi"),
    tr("Reliability and Fault Tolerance", "Độ tin cậy và khả năng chịu lỗi"),
    tr(
      "Define success from the buyer’s perspective. A fast response that charges twice is a failure.",
      "Hãy đo thành công từ phía người mua. Phản hồi nhanh mà trừ tiền hai lần vẫn là thất bại.",
    ),
    [
      tr(
        "List the faults you expect and the behavior the service must preserve.",
        "Liệt kê những lỗi có thể xảy ra và hành vi dịch vụ phải duy trì.",
      ),
      tr(
        "Choose a measurable indicator, a target and a time window.",
        "Chọn chỉ số đo được, ngưỡng mục tiêu và khoảng thời gian đánh giá.",
      ),
    ],
    [
      "🚆",
      tr("The last train", "Chuyến tàu cuối"),
      tr(
        "A ticket machine jams. A clerk issues the same ticket before departure, so you still board.",
        "Máy in vé bị kẹt. Nhân viên cấp lại đúng vé trước giờ khởi hành nên bạn vẫn lên tàu.",
      ),
      tr("Broken printer", "Máy in hỏng"),
      tr("A contained fault", "Lỗi đã được cô lập"),
    ],
    [
      [
        tr("Hardware and software faults", "Lỗi phần cứng và phần mềm"),
        "Correlation",
        tr(
          "Redundant disks can cover independent drive faults. A shared software defect can cause all replicas to fail on the same input.",
          "Ổ đĩa dự phòng giúp chịu lỗi ổ đĩa độc lập. Lỗi phần mềm chung có thể làm mọi bản sao hỏng với cùng đầu vào.",
        ),
        tr(
          "A malformed post crashes every feed worker. Isolate that event, alert the team and test the fix against the failing example.",
          "Bài sai định dạng làm mọi tiến trình bảng tin dừng. Cô lập sự kiện, báo cho nhóm và kiểm thử bản sửa với mẫu gây lỗi.",
        ),
      ],
      [
        tr("Humans and reliability", "Con người và độ tin cậy"),
        "Blameless postmortem",
        tr(
          "Reconstruct what operators saw and why each action made sense. Improve controls and verify that the changes prevent a repeat.",
          "Dựng lại thông tin người trực nhìn thấy và lý do họ hành động. Cải thiện công cụ rồi xác minh biện pháp phòng ngừa thay vì đổ lỗi.",
        ),
        tr(
          "After a global cache flush, add a preview of affected keys, a staged rollout and a tested rollback procedure.",
          "Sau sự cố xóa bộ nhớ đệm toàn hệ thống, thêm xem trước các khóa bị ảnh hưởng, triển khai từng phần và diễn tập quay lui.",
        ),
      ],
      [
        tr("Fault and failure", "Lỗi và sự cố dịch vụ"),
        "Fault tolerance",
        tr(
          "A fault is a component going wrong. A failure occurs when the system breaks its promise.",
          "Một thành phần trục trặc là lỗi. Khi hệ thống không thực hiện được cam kết thì dịch vụ gặp sự cố.",
        ),
        tr(
          "A replica takes over a failed primary before any deadline expires.",
          "Bản sao thay máy chủ chính bị hỏng trước khi yêu cầu hết hạn.",
        ),
      ],
      [
        tr("Indicator and objective", "Chỉ số và mục tiêu"),
        "SLI / SLO",
        tr(
          "The SLI measures the share of eligible checkouts completed correctly within two seconds. The SLO sets a target of 99.9% over 30 days.",
          "SLI đo tỷ lệ thanh toán hợp lệ được xử lý đúng trong hai giây. SLO đặt mục tiêu 99,9% trong 30 ngày.",
        ),
        tr(
          "With 20,000 attempts, the error budget allows 20 misses. Count timeouts too.",
          "Với 20.000 lượt, ngân sách lỗi cho phép 20 lượt không đạt. Phải tính cả yêu cầu hết hạn.",
        ),
      ],
    ],
    [
      tr(
        "Extension · A lost payment receipt",
        "Mở rộng · Mất phản hồi thanh toán",
      ),
      tr(
        "The app retries a charge with a new order ID after a timeout.",
        "Ứng dụng thử trừ tiền lại bằng mã đơn mới sau khi hết hạn.",
      ),
      tr(
        "Reuse one idempotency key per purchase. Store the outcome atomically with the charge at the payment provider.",
        "Dùng lại khóa idempotency của giao dịch. Bên thu tiền ghi nhận kết quả và khoản thu trong cùng một thao tác nguyên tử.",
      ),
      tr(
        "A retry can retrieve the original result without a second debit.",
        "Lần thử lại lấy kết quả ban đầu mà không trừ tiền thêm.",
      ),
    ],
    [
      tr(
        "Error budget = eligible events × (1 − target).",
        "Ngân sách lỗi = số lượt hợp lệ × (1 − mục tiêu).",
      ),
      tr(
        "Test recovery as well as detection.",
        "Kiểm thử cả phát hiện lỗi và phục hồi.",
      ),
    ],
    [
      tr("Shared faults", "Lỗi chung"),
      tr(
        "Identical replicas can all run the same faulty release. Roll it out to a small group first.",
        "Mọi bản sao có thể cùng chạy một phiên bản lỗi. Hãy triển khai thử trên nhóm nhỏ.",
      ),
    ],
    [
      [
        tr(
          "Can a fault be invisible to buyers?",
          "Lỗi có thể không ảnh hưởng người mua không?",
        ),
        tr(
          "Yes, if recovery preserves the promised result and deadline.",
          "Có, nếu phục hồi vẫn đảm bảo kết quả và thời hạn.",
        ),
        tr("Spare printer", "Máy in dự phòng"),
      ],
      [
        tr("How do SLI and SLO differ?", "SLI và SLO khác nhau ra sao?"),
        tr(
          "SLI is what you measured. SLO is the target over a window.",
          "SLI là kết quả đo. SLO là mục tiêu trong một khoảng thời gian.",
        ),
        tr("Reading and target", "Số đo và đích"),
      ],
    ],
    [
      [
        tr(
          "A disk dies. Every order still succeeds on time.",
          "Một ổ đĩa hỏng. Mọi đơn vẫn được xử lý đúng hạn.",
        ),
        tr("What happened?", "Điều gì đã xảy ra?"),
        [
          tr("Service failure", "Sự cố dịch vụ"),
          tr("A tolerated fault", "Lỗi đã được xử lý"),
          tr("An SLO violation", "Vi phạm SLO"),
        ],
        1,
        tr(
          "The disk failed but the service kept its promise.",
          "Ổ đĩa hỏng nhưng dịch vụ vẫn giữ cam kết.",
        ),
      ],
    ],
  );
  add(
    "scalability",
    "green",
    tr("Scalability", "Khả năng mở rộng"),
    tr(
      "Which part of the workload is growing?",
      "Thành phần tải nào đang tăng?",
    ),
    tr(
      "Describe the load before deciding what to scale.",
      "Mô tả tải trước khi quyết định mở rộng thành phần nào.",
    ),
    [
      tr(
        "Measure read rate, write rate, object sizes and skew.",
        "Đo tốc độ đọc, ghi, kích thước đối tượng và độ lệch phân bố.",
      ),
      tr(
        "Hold resources fixed to measure degradation. Then add resources to restore the target.",
        "Giữ nguyên tài nguyên để đo mức suy giảm. Sau đó tăng tài nguyên để khôi phục mục tiêu.",
      ),
    ],
    [
      "📬",
      tr("Delivering flyers", "Phát tờ rơi"),
      tr(
        "Two shops print one announcement each. One reaches 30 homes, the other a whole city.",
        "Hai cửa hàng cùng in một thông báo. Một nơi gửi đến 30 hộ, nơi kia gửi cả thành phố.",
      ),
      tr("Homes per flyer", "Số hộ mỗi thông báo"),
      tr("Fan-out per write", "Số đích mỗi lần ghi"),
    ],
    [
      [
        tr("Sharing resources", "Chia sẻ tài nguyên"),
        "Shared-memory · Shared-disk · Shared-nothing",
        tr(
          "Shared-memory processors use a common address space. Shared-disk nodes have private memory but access common storage. Shared-nothing nodes own their memory and disks and exchange messages.",
          "Với shared-memory, các bộ xử lý dùng chung không gian địa chỉ. Shared-disk dùng bộ nhớ riêng và ổ lưu trữ chung. Shared-nothing dùng bộ nhớ và đĩa riêng, trao đổi bằng thông điệp.",
        ),
        tr(
          "Feed workers on one server can share RAM. Independent servers may coordinate writes to shared disks, or own separate shards and route requests by reader ID.",
          "Các tiến trình trên một máy có thể dùng chung RAM. Các máy riêng có thể phối hợp ghi đĩa chung hoặc giữ phân mảnh riêng và định tuyến theo mã người đọc.",
        ),
      ],
      [
        tr("Principles for scaling", "Nguyên tắc mở rộng"),
        "Parallelism",
        tr(
          "Split work into independent units. Measure the busiest unit and the cost of coordination before adding machines.",
          "Chia công việc thành các phần độc lập. Đo phần bận nhất và chi phí phối hợp trước khi thêm máy.",
        ),
        tr(
          "Partition timelines by reader ID and batch updates per partition. A shared global counter can still serialize all writes.",
          "Chia bảng tin theo mã người đọc và ghi theo lô trên từng phân vùng. Một bộ đếm chung vẫn có thể buộc các lượt ghi chạy tuần tự.",
        ),
      ],
      [
        tr("Load parameters", "Tham số tải"),
        "Throughput",
        tr(
          "Throughput counts completed operations per unit of time. Under overload it can trail arrivals.",
          "Thông lượng đếm thao tác hoàn tất mỗi đơn vị thời gian. Khi quá tải, tốc độ hoàn tất thấp hơn tốc độ đến.",
        ),
        tr(
          "At 600 arrivals/s and 500 completions/s, a queue with no drops grows by 6,000 in a minute.",
          "600 lượt đến và 500 lượt xong mỗi giây khiến hàng đợi tăng 6.000 lượt mỗi phút nếu không bỏ lượt nào.",
        ),
      ],
      [
        tr("Uneven distribution", "Phân bố lệch"),
        "Hot key",
        tr(
          "A popular key can saturate one partition while the fleet looks idle.",
          "Một khóa phổ biến có thể làm quá tải một phân vùng dù cả cụm còn rảnh.",
        ),
        tr(
          "If one seller gets 60% of writes, hashing by seller keeps all those writes together.",
          "Nếu một cửa hàng nhận 60% lượt ghi thì băm theo mã cửa hàng vẫn dồn các lượt đó vào một nơi.",
        ),
      ],
    ],
    [
      tr("Social feed", "Bảng tin"),
      tr(
        "Copy every post into millions of inboxes immediately.",
        "Sao chép ngay mọi bài vào hàng triệu hộp thư.",
      ),
      tr(
        "Precompute ordinary feeds and merge celebrity posts at read time.",
        "Tạo sẵn bảng tin thông thường rồi ghép bài của người nổi tiếng khi đọc.",
      ),
      tr(
        "This bounds write bursts at the cost of extra read work.",
        "Giảm đột biến ghi nhưng tăng công việc lúc đọc.",
      ),
    ],
    [
      tr(
        "Specify the load and the performance target together.",
        "Luôn nêu tải cùng mục tiêu hiệu năng.",
      ),
      tr(
        "Test with skewed keys and bursts.",
        "Thử tải lệch và tải tăng đột biến.",
      ),
    ],
    [
      tr("Linear extrapolation", "Ngoại suy tuyến tính"),
      tr(
        "Twice as many workers may still share one saturated database.",
        "Số tiến trình tăng gấp đôi vẫn có thể cùng phụ thuộc vào một cơ sở dữ liệu quá tải.",
      ),
    ],
    [
      [
        tr("How do you measure throughput?", "Đo thông lượng thế nào?"),
        tr(
          "Count completed operations per time interval.",
          "Đếm thao tác hoàn thành trong một khoảng thời gian.",
        ),
        "ops/s",
      ],
      [
        tr("Why measure fan-out?", "Vì sao cần đo fan-out?"),
        tr(
          "A single input can trigger many downstream writes.",
          "Một đầu vào có thể gây nhiều lượt ghi phía sau.",
        ),
        tr("One post, many inboxes", "Một bài, nhiều hộp thư"),
      ],
    ],
    [
      [
        tr(
          "800 jobs arrive per second. Workers finish 650/s without drops.",
          "800 việc đến mỗi giây. Hệ thống xử lý 650 việc/giây và không bỏ việc.",
        ),
        tr(
          "Queue growth after 20 seconds?",
          "Sau 20 giây hàng đợi tăng bao nhiêu?",
        ),
        ["150", "3 000", "13 000"],
        1,
        "(800 − 650) × 20 = 3 000.",
      ],
      [
        tr(
          "One partition is full while average CPU is 20%.",
          "Một phân vùng quá tải dù CPU trung bình là 20%.",
        ),
        tr("What should you inspect first?", "Kiểm tra gì trước?"),
        [
          tr("Total users", "Tổng số người dùng"),
          tr("Average disk size", "Dung lượng đĩa trung bình"),
          tr("Request rate by key", "Tần suất theo khóa"),
        ],
        2,
        tr(
          "A hot key can hide behind a low average.",
          "Trung bình thấp có thể che khuất một khóa quá tải.",
        ),
      ],
    ],
  );

  add(
    "maintainability",
    "yellow",
    tr("Maintainability", "Khả năng bảo trì"),
    tr(
      "Can the next team change this safely?",
      "Đội tiếp theo có thể thay đổi an toàn không?",
    ),
    tr(
      "Make routine operations predictable and changes reversible.",
      "Chuẩn hóa vận hành thường ngày và chuẩn bị đường lui cho thay đổi.",
    ),
    [
      tr(
        "Give operators signals, instructions and safe controls.",
        "Cung cấp tín hiệu, hướng dẫn và công cụ an toàn cho người vận hành.",
      ),
      tr(
        "Hide accidental complexity behind a small, stable interface.",
        "Ẩn độ phức tạp không cần thiết sau một giao diện nhỏ, ổn định.",
      ),
    ],
    [
      "🚇",
      tr("A station renovation", "Cải tạo nhà ga"),
      tr(
        "Open a new exit, redirect passengers, then close the old exit after the last passenger leaves.",
        "Mở lối mới, hướng dẫn hành khách chuyển lối rồi đóng lối cũ khi khách cuối cùng đã ra.",
      ),
      tr("Two exits in service", "Hai lối cùng hoạt động"),
      tr("Backward compatibility", "Tương thích ngược"),
    ],
    [
      [
        tr("Operability", "Khả năng vận hành"),
        "Runbook",
        tr(
          "A useful alert names the user impact and the first safe action.",
          "Cảnh báo hữu ích nêu ảnh hưởng đến người dùng và hành động an toàn đầu tiên.",
        ),
        tr(
          "Link a rising checkout error rate to the release log and rollback steps.",
          "Gắn cảnh báo tăng lỗi thanh toán với lịch sử phát hành và các bước quay lui.",
        ),
      ],
      [
        tr("Simplicity", "Tính đơn giản"),
        "Abstraction",
        tr(
          "Keep one owner for each rule so callers need fewer assumptions.",
          "Đặt mỗi quy tắc ở một nơi để bên gọi cần ít giả định hơn.",
        ),
        tr(
          "All clients use the same tax calculator with explicit rounding.",
          "Mọi ứng dụng dùng chung bộ tính thuế có quy tắc làm tròn rõ ràng.",
        ),
      ],
      [
        tr("Evolvability", "Khả năng thích ứng"),
        "Expand / contract",
        tr(
          "Allow old and new versions to coexist during a rollout.",
          "Cho phép phiên bản cũ và mới cùng hoạt động khi triển khai.",
        ),
        tr(
          "Add a currency field before requiring it on every invoice.",
          "Thêm trường tiền tệ trước khi bắt buộc mọi hóa đơn phải có.",
        ),
      ],
    ],
    [
      tr("Renaming a database column", "Đổi tên cột dữ liệu"),
      tr(
        "Rename the column while old servers still read it.",
        "Đổi tên khi máy chủ cũ vẫn đọc cột đó.",
      ),
      tr(
        "Add a column, write both atomically, backfill missing values, verify, then switch readers.",
        "Thêm cột, ghi đồng thời cả hai trong một giao dịch, bổ sung giá trị thiếu, kiểm tra rồi chuyển luồng đọc.",
      ),
      tr(
        "Retaining the old column through the rollback window keeps old binaries usable.",
        "Giữ cột cũ trong thời hạn quay lui để bản cũ vẫn hoạt động.",
      ),
    ],
    [
      tr(
        "Rehearse rollback before deploying.",
        "Diễn tập quay lui trước khi triển khai.",
      ),
      tr(
        "Remove legacy paths once their consumers are gone.",
        "Gỡ luồng cũ khi không còn bên sử dụng.",
      ),
    ],
    [
      tr("Untested backups", "Bản sao lưu chưa kiểm thử"),
      tr(
        "A completed backup says little about recovery time. Restore into an isolated environment and verify the data.",
        "Sao lưu xong chưa cho biết thời gian phục hồi. Hãy khôi phục trong môi trường riêng và kiểm tra dữ liệu.",
      ),
    ],
    [
      [
        tr("What belongs in a runbook?", "Cẩm nang vận hành cần gì?"),
        tr(
          "Symptoms, checks, safe actions and verification.",
          "Triệu chứng, cách kiểm tra, xử lý an toàn và xác minh.",
        ),
        tr("Guide the on-call engineer", "Hỗ trợ người trực"),
      ],
      [
        tr("When can a legacy column go?", "Khi nào được bỏ cột cũ?"),
        tr(
          "When readers, writers and rollback versions no longer depend on it.",
          "Khi các luồng đọc, ghi và phiên bản quay lui không còn cần nó.",
        ),
        tr("Last passenger", "Hành khách cuối"),
      ],
    ],
    [
      [
        tr(
          "Clients upgrade at different times.",
          "Các ứng dụng nâng cấp khác thời điểm.",
        ),
        tr(
          "How should a new field start?",
          "Ban đầu nên thêm trường mới thế nào?",
        ),
        [
          tr("Optional with a safe default", "Tùy chọn với mặc định an toàn"),
          tr("Immediately mandatory", "Bắt buộc ngay"),
          tr("Reject old clients", "Từ chối bản cũ"),
        ],
        0,
        tr(
          "Both versions can work during migration.",
          "Cả hai phiên bản vẫn dùng được khi chuyển đổi.",
        ),
      ],
      [
        tr(
          "Backups run nightly. Recovery must take under an hour.",
          "Sao lưu mỗi đêm. Phục hồi phải dưới một giờ.",
        ),
        tr("Which evidence is strongest?", "Bằng chứng nào tốt nhất?"),
        [
          tr("A green backup job", "Tác vụ sao lưu thành công"),
          tr("A timed, verified restore", "Phục hồi có đo giờ và xác minh"),
          tr("More backup copies", "Thêm bản sao"),
        ],
        1,
        tr(
          "Only a restore exercise measures the complete recovery path.",
          "Diễn tập khôi phục mới đo được toàn bộ quá trình phục hồi.",
        ),
      ],
    ],
  );
  return { lessons, cards, questions };
}

export const chapter2 = { en: createChapter("en"), vi: createChapter("vi") };

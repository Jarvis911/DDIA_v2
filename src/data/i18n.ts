export type Lang = "en" | "vi";

export interface UIStrings {
  appSubtitle: string;
  chapterTitle: string;
  bookBadge: string;
  searchPlaceholder: string;
  searchModalPlaceholder: string;
  searchEmptyPrefix: string;
  searchEmptyHint: string;
  masteryLabel: string;
  tabs: {
    guide: string;
    lab: string;
    flashcards: string;
    quiz: string;
    cheatsheet: string;
  };
  sidebar: {
    activeChapterBadge: string;
    activeChapterTitle: string;
    lessonsHeading: string;
    bookMapHeading: string;
    comingNext: string;
    showAllChapters: string;
    toggleNavAria: string;
  };
  lesson: {
    lessonWord: string;
    ofWord: string;
    readSuffix: string;
    completed: string;
    markAsRead: string;
    oneThingHeading: string;
    tldrHeading: string;
    analogyTag: string;
    keyIdeasHeading: string;
    realExampleLabel: string;
    caseStudyTag: string;
    inPracticePrefix: string;
    whatGoesWrong: string;
    smartArch: string;
    whyItWorks: string;
    mustRememberHeading: string;
    watchOutPrefix: string;
    previous: string;
    lessonCompletedBtn: string;
    markCompleteBtn: string;
    nextLesson: string;
    tryLab: string;
  };
  lab: {
    title: string;
    subtitle: string;
    activeChallenge: string;
    traffic: string;
    dataset: string;
    liveProfile: string;
    reset: string;
    idealBadge: string;
    architectMatch: string;
    currentFit: string;
    decisionsUnit: string;
    hideAnswer: string;
    revealAnswer: string;
    applyRecommended: string;
    hintPrefix: string;
    hintSuffix: string;
    metrics: {
      simplicity: string;
      readSpeed: string;
      faultTolerance: string;
      analyticsSafety: string;
      costFit: string;
    };
    groups: {
      workloadSplit: { title: string; subtitle: string; optA: string; hintA: string; optB: string; hintB: string };
      dataStrategy: { title: string; subtitle: string; optA: string; hintA: string; optB: string; hintB: string };
      hosting: { title: string; subtitle: string; optA: string; hintA: string; optB: string; hintB: string };
      topology: { title: string; subtitle: string; optA: string; hintA: string; optB: string; hintB: string };
    };
  };
  flashcards: {
    title: string;
    subtitle: string;
    all: string;
    stillLearning: string;
    shuffleTitle: string;
    masteredCountSuffix: string;
    allMasteredTitle: string;
    allMasteredDesc: string;
    reviewAllBtn: string;
    cardWord: string;
    ofWord: string;
    questionLabel: string;
    answerPrefix: string;
    tapToReveal: string;
    tapToFlipBack: string;
    memoryHook: string;
    previous: string;
    masteredUndo: string;
    markMastered: string;
    next: string;
  };
  quiz: {
    title: string;
    subtitle: string;
    bestLabel: string;
    answeredSuffix: string;
    scoredPrefix: string;
    scoredMid: string;
    msgPerfect: string;
    msgGood: string;
    msgTryAgain: string;
    retakeBtn: string;
    questionWord: string;
    ofWord: string;
    scenarioPrefix: string;
    spotOn: string;
    takeaway: string;
    reviewLesson: string;
    moreToAnswerPrefix: string;
    moreToAnswerSuffix: string;
    allAnsweredPrompt: string;
    checkAnswersBtn: string;
  };
  cheatsheet: {
    badge: string;
    title: string;
    subtitle: string;
    printBtn: string;
    quote: string;
    quoteAuthor: string;
    avoidPrefix: string;
    openLesson: string;
    matrixTitle: string;
    colAxis: string;
    colOptA: string;
    colOptB: string;
    matrixRows: Array<{
      axis: string;
      aLabel: string;
      aDesc: string;
      bLabel: string;
      bDesc: string;
    }>;
  };
  theme: {
    toLight: string;
    toDark: string;
  };
}

export const UI_STRINGS: Record<Lang, UIStrings> = {
  en: {
    appSubtitle: "Chapter 1: Trade-Offs in Data Architecture",
    chapterTitle: "Chapter 1: Trade-Offs in Data Architecture",
    bookBadge: "Designing Data-Intensive Applications • 2nd Edition (Kleppmann & Riccomini)",
    searchPlaceholder: "Search Chapter 1 (OLTP, CDC, Iceberg, GDPR...)",
    searchModalPlaceholder:
      "Search lessons, analogies, or terms (e.g. OLAP, CDC, Iceberg, GDPR)...",
    searchEmptyPrefix: "No matches found for",
    searchEmptyHint: 'Try "OLTP", "Cloud", "Derived", or "GDPR".',
    masteryLabel: "Ch. {chapter} Mastery",
    tabs: {
      guide: "Study Guide",
      lab: "Trade-Off Lab",
      flashcards: "Flashcards",
      quiz: "Quiz",
      cheatsheet: "Cheat Sheet",
    },
    sidebar: {
      activeChapterBadge: "Chapter {chapter} • Active",
      activeChapterTitle: "Trade-Offs in Data Systems Architecture",
      lessonsHeading: "Chapter {chapter} Lessons",
      bookMapHeading: "DDIA 2nd Ed. Book Map (14 Ch.)",
      comingNext: "Coming next",
      showAllChapters: "Show all 14 chapters",
      toggleNavAria: "Toggle chapter navigation",
    },
    lesson: {
      lessonWord: "Lesson",
      ofWord: "of",
      readSuffix: "read",
      completed: "Completed",
      markAsRead: "Mark as read",
      oneThingHeading: "If You Only Remember One Thing",
      tldrHeading: "60-Second Summary (TL;DR)",
      analogyTag: "Easy Mental Model",
      keyIdeasHeading: "Key Ideas & Concrete Examples",
      realExampleLabel: "Real Example:",
      caseStudyTag: "Real-World Case Study",
      inPracticePrefix: "In Practice:",
      whatGoesWrong: "What Goes Wrong",
      smartArch: "Suggested approach",
      whyItWorks: "Why it works:",
      mustRememberHeading: "What You Must Remember",
      watchOutPrefix: "Watch Out:",
      previous: "Previous",
      lessonCompletedBtn: "Lesson Completed!",
      markCompleteBtn: "Mark Lesson Complete",
      nextLesson: "Next Lesson",
      tryLab: "Try Trade-Off Lab",
    },
    lab: {
      title: "Architecture Trade-Off Studio",
      subtitle:
        "Practice thinking like a DDIA architect! Pick a real company scenario below, flip the 4 Chapter 1 architectural decisions, and watch how every gain creates a trade-off.",
      activeChallenge: "Active Challenge",
      traffic: "Traffic",
      dataset: "Dataset",
      liveProfile: "Live Architecture Trade-Off Profile",
      reset: "Reset",
      idealBadge: "Ideal",
      architectMatch: "Architect Match",
      currentFit: "Current Fit:",
      decisionsUnit: "Decisions",
      hideAnswer: "Hide Suggested Design",
      revealAnswer: "Reveal Suggested Design",
      applyRecommended: "Apply Recommended Config",
      hintPrefix: "Adjust the 4 switches on the left to match the workload of",
      hintSuffix: 'or click "Reveal Suggested Design" to see the reasoning.',
      metrics: {
        simplicity: "Ops Simplicity",
        readSpeed: "Read Speed & Scale",
        faultTolerance: "Fault Tolerance",
        analyticsSafety: "Analytics Isolation",
        costFit: "Cost Fit for Scenario",
      },
      groups: {
        workloadSplit: {
          title: "1. Operational vs Analytical Workload",
          subtitle: "How should business dashboards & reports run?",
          optA: "Single Shared DB",
          hintA: "Simple; fine for small data",
          optB: "Separate OLTP + OLAP",
          hintB: "Protects live users from heavy scans",
        },
        dataStrategy: {
          title: "2. System of Record vs Derived Data",
          subtitle: "Should reads hit the primary DB or derived caches/indexes?",
          optA: "Direct SoR Reads",
          hintA: "Always fresh, zero sync bugs",
          optB: "SoR + Cache / Search",
          hintB: "Ultra-fast reads, eventual consistency",
        },
        hosting: {
          title: "3. Cloud vs Self-Hosting",
          subtitle: "Where should the infrastructure live?",
          optA: "Cloud Managed / Serverless",
          hintA: "Elastic scaling, minimal ops toil",
          optB: "Self-Hosted Bare Metal",
          hintB: "Cheaper at massive steady 24/7 scale",
        },
        topology: {
          title: "4. Single-Node vs Distributed",
          subtitle: "How many nodes should own live data?",
          optA: "Single-Node (Scale-Up)",
          hintA: "Simple ACID, zero partial failures",
          optB: "Distributed Cluster",
          hintB: "Multi-region scale & high availability",
        },
      },
    },
    flashcards: {
      title: "Active Recall Flashcards",
      subtitle: "Tap any card to flip. Mark concepts as mastered to track your memory!",
      all: "All",
      stillLearning: "Still Learning",
      shuffleTitle: "Shuffle deck",
      masteredCountSuffix: "Mastered",
      allMasteredTitle: "You've mastered every flashcard in this chapter!",
      allMasteredDesc:
        'Switch back to "All" to review them again, or test yourself in the Chapter Quiz.',
      reviewAllBtn: "Review All Cards",
      cardWord: "Card",
      ofWord: "of",
      questionLabel: "Question",
      answerPrefix: "Answer",
      tapToReveal: "Click card or press Space to reveal answer",
      tapToFlipBack: "Click again to flip back",
      memoryHook: "Memory Hook:",
      previous: "Previous",
      masteredUndo: "Mastered (Undo)",
      markMastered: "Mark as Mastered",
      next: "Next",
    },
    quiz: {
      title: "Chapter {chapter} Scenario Mastery Quiz",
      subtitle:
        "8 real-world system design questions — no rote memorization, just practical architectural thinking.",
      bestLabel: "Best:",
      answeredSuffix: "answered",
      scoredPrefix: "You scored",
      scoredMid: "out of",
      msgPerfect: "Flawless! You've completely nailed DDIA v2 Chapter {chapter}.",
      msgGood: "Strong grasp of architectural trade-offs! Review any missed items below.",
      msgTryAgain:
        "Great start — read the explanations below and jump back to any lesson for a quick refresher.",
      retakeBtn: "Retake Quiz",
      questionWord: "Question",
      ofWord: "of",
      scenarioPrefix: "Scenario:",
      spotOn: "Spot on!",
      takeaway: "Architectural Takeaway:",
      reviewLesson: "Review Lesson",
      moreToAnswerPrefix: "Answer",
      moreToAnswerSuffix: "more question(s) to grade your quiz.",
      allAnsweredPrompt: "All questions answered! Ready to see your score?",
      checkAnswersBtn: "Check Answers",
    },
    cheatsheet: {
      badge: "1-Page Revision Sheet",
      title: "Chapter 1 Cheat Sheet — Everything to Remember",
      subtitle:
        "Review the entire 40-page chapter in under 2 minutes before interviews or exams.",
      printBtn: "Print / Save PDF",
      quote: "“There are no solutions; there are only trade-offs.”",
      quoteAuthor: "— Thomas Sowell, quoted in DDIA 2nd Edition, Chapter 1",
      avoidPrefix: "Avoid:",
      openLesson: "Open full lesson & diagram",
      matrixTitle: "Master Trade-Off Decision Cheat Table",
      colAxis: "Decision Axis",
      colOptA: "Choose Option A When...",
      colOptB: "Choose Option B When...",
      matrixRows: [
        {
          axis: "OLTP vs OLAP",
          aLabel: "OLTP:",
          aDesc: "Live user requests, small row lookups, millisecond latency.",
          bLabel: "OLAP:",
          bDesc: "Scanning millions of rows for BI dashboards, trends, ML.",
        },
        {
          axis: "SoR vs Derived",
          aLabel: "System of Record:",
          aDesc: "Must never lose truth; authoritative writes.",
          bLabel: "Derived Data:",
          bDesc: "Need blazing reads/search and can tolerate slight lag.",
        },
        {
          axis: "Cloud vs Self-Host",
          aLabel: "Cloud:",
          aDesc: "Small team, spiky traffic, need speed & elastic compute.",
          bLabel: "Self-Host:",
          bDesc: "Massive flat 24/7 load where cloud bills dominate.",
        },
        {
          axis: "Single vs Distributed",
          aLabel: "Single-Node:",
          aDesc: "Data fits on 1 beefy machine; keep ACID simple!",
          bLabel: "Distributed:",
          bDesc: "Exceeds 1 server, need zero-downtime HA, or global low latency.",
        },
      ],
    },
    theme: {
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode",
    },
  },
  vi: {
    appSubtitle: "Chương 1: Đánh đổi trong Thiết kế Kiến trúc Dữ liệu",
    chapterTitle: "Chương 1: Đánh đổi trong Kiến trúc Hệ thống Dữ liệu",
    bookBadge:
      "Designing Data-Intensive Applications • Ấn bản 2 (Martin Kleppmann & Chris Riccomini)",
    searchPlaceholder: "Tìm nhanh Chương 1 (OLTP, CDC, Iceberg, GDPR...)",
    searchModalPlaceholder:
      "Tìm bài học, ví dụ hoặc thuật ngữ (VD: OLAP, CDC, Iceberg, GDPR)...",
    searchEmptyPrefix: "Không tìm thấy kết quả cho",
    searchEmptyHint: 'Thử tìm "OLTP", "Cloud", "Derived", hoặc "GDPR".',
    masteryLabel: "Tiến độ Ch. {chapter}",
    tabs: {
      guide: "Bài học",
      lab: "Phòng Lab Đánh đổi",
      flashcards: "Thẻ ghi nhớ",
      quiz: "Kiểm tra",
      cheatsheet: "Tóm tắt 1 trang",
    },
    sidebar: {
      activeChapterBadge: "Chương {chapter} • Đang học",
      activeChapterTitle: "Đánh đổi trong Kiến trúc Hệ thống Dữ liệu",
      lessonsHeading: "Các bài học Chương {chapter}",
      bookMapHeading: "Lộ trình trọn bộ DDIA v2 (14 Ch.)",
      comingNext: "Sắp ra mắt",
      showAllChapters: "Xem đủ 14 chương",
      toggleNavAria: "Mở/đóng mục lục chương",
    },
    lesson: {
      lessonWord: "Bài",
      ofWord: "trên",
      readSuffix: "đọc",
      completed: "Đã học xong",
      markAsRead: "Đánh dấu đã đọc",
      oneThingHeading: "Nếu Chỉ Nhớ 1 Câu Duy Nhất",
      tldrHeading: "Tóm tắt 60 giây (TL;DR)",
      analogyTag: "Ví dụ đời thường cực dễ hiểu",
      keyIdeasHeading: "Khái niệm cốt lõi & Ví dụ thực tế",
      realExampleLabel: "Ví dụ thực tế:",
      caseStudyTag: "Tình huống thực chiến",
      inPracticePrefix: "Trong thực tế:",
      whatGoesWrong: "Rủi ro",
      smartArch: "Hướng giải quyết",
      whyItWorks: "Vì sao hiệu quả:",
      mustRememberHeading: "Những điều BẮT BUỘC phải nhớ",
      watchOutPrefix: "Cẩn thận bẫy:",
      previous: "Bài trước",
      lessonCompletedBtn: "Đã hoàn thành bài!",
      markCompleteBtn: "Đánh dấu hoàn thành",
      nextLesson: "Bài tiếp theo",
      tryLab: "Thử Phòng Lab Đánh đổi",
    },
    lab: {
      title: "Phòng Lab Thực hành Đánh đổi Kiến trúc",
      subtitle:
        "Tập tư duy như một kiến trúc sư DDIA! Chọn 1 bài toán công ty thực tế bên dưới, gạt 4 công tắc kiến trúc của Chương 1 và xem mọi lợi ích đều đi kèm cái giá phải trả.",
      activeChallenge: "Thử thách hiện tại",
      traffic: "Lưu lượng",
      dataset: "Dung lượng",
      liveProfile: "Chỉ số Đánh đổi Kiến trúc (Trực tiếp)",
      reset: "Đặt lại",
      idealBadge: "Khuyên dùng",
      architectMatch: "Chuẩn Kiến trúc sư",
      currentFit: "Độ khớp hiện tại:",
      decisionsUnit: "quyết định",
      hideAnswer: "Ẩn phương án gợi ý",
      revealAnswer: "Xem phương án gợi ý",
      applyRecommended: "Áp dụng cấu hình tối ưu",
      hintPrefix: "Hãy điều chỉnh 4 lựa chọn bên trái sao cho hợp với bài toán",
      hintSuffix: 'hoặc bấm "Xem phương án gợi ý" để xem giải thích.',
      metrics: {
        simplicity: "Độ đơn giản vận hành",
        readSpeed: "Tốc độ đọc & Mở rộng",
        faultTolerance: "Chịu lỗi (High Availability)",
        analyticsSafety: "An toàn cho Analytics",
        costFit: "Tối ưu chi phí cho bài toán",
      },
      groups: {
        workloadSplit: {
          title: "1. Tách tác vụ Vận hành (OLTP) & Phân tích (OLAP)",
          subtitle: "Các dashboard báo cáo doanh thu nên chạy ở đâu?",
          optA: "Dùng chung 1 Database",
          hintA: "Đơn giản; ổn khi dữ liệu còn nhỏ",
          optB: "Tách riêng OLTP + OLAP",
          hintB: "Bảo vệ user thật khỏi query nặng",
        },
        dataStrategy: {
          title: "2. System of Record vs Dữ liệu phái sinh (Derived)",
          subtitle: "Lượt đọc nên chọc thẳng DB chính hay qua Cache/Search?",
          optA: "Đọc thẳng DB chính (SoR)",
          hintA: "Luôn mới nhất, không lo lệch sync",
          optB: "SoR + Cache / Search Index",
          hintB: "Đọc siêu nhanh, chấp nhận trễ nhẹ",
        },
        hosting: {
          title: "3. Cloud hay Tự vận hành (Self-Hosting)",
          subtitle: "Hạ tầng máy chủ nên đặt ở đâu?",
          optA: "Cloud Managed / Serverless",
          hintA: "Co giãn tự động, ít tốn công Ops",
          optB: "Tự mua máy chủ (Bare Metal)",
          hintB: "Rẻ hơn nhiều khi tải siêu lớn & đều 24/7",
        },
        topology: {
          title: "4. Một máy (Single-Node) hay Phân tán (Distributed)",
          subtitle: "Dữ liệu live nên chạy trên mấy node?",
          optA: "Single-Node (Scale-Up)",
          hintA: "ACID đơn giản, không lỗi bán phần",
          optB: "Cụm Phân tán (Distributed)",
          hintB: "Scale đa vùng & chịu chết máy chủ",
        },
      },
    },
    flashcards: {
      title: "Thẻ Ghi nhớ Chủ động (Flashcards)",
      subtitle:
        "Bấm vào thẻ để lật xem đáp án và mẹo nhớ nhanh. Đánh dấu 'Đã thuộc' để theo dõi tiến độ!",
      all: "Tất cả",
      stillLearning: "Đang ôn",
      shuffleTitle: "Trộn thứ tự thẻ",
      masteredCountSuffix: "Đã thuộc",
      allMasteredTitle: "Xuất sắc! Bạn đã thuộc hết thẻ ghi nhớ chương này!",
      allMasteredDesc:
        'Chuyển lại mục "Tất cả" để ôn lại, hoặc sang tab Kiểm tra để thử sức với bài tập tình huống.',
      reviewAllBtn: "Ôn lại toàn bộ thẻ",
      cardWord: "Thẻ",
      ofWord: "/",
      questionLabel: "Câu hỏi",
      answerPrefix: "Đáp án",
      tapToReveal: "Bấm vào thẻ hoặc nhấn phím Space để xem đáp án",
      tapToFlipBack: "Bấm lần nữa để lật lại",
      memoryHook: "Mẹo nhớ nhanh:",
      previous: "Thẻ trước",
      masteredUndo: "Đã thuộc (Bỏ chọn)",
      markMastered: "Đánh dấu Đã thuộc",
      next: "Thẻ sau",
    },
    quiz: {
      title: "Bài kiểm tra Tình huống Chương {chapter}",
      subtitle:
        "8 câu hỏi thiết kế hệ thống sát thực tế — không học vẹt, tập phản xạ chọn kiến trúc đúng.",
      bestLabel: "Cao nhất:",
      answeredSuffix: "đã chọn",
      scoredPrefix: "Bạn đạt",
      scoredMid: "trên",
      msgPerfect: "Tuyệt đối! Bạn đã nắm chắc tư duy kiến trúc DDIA v2 Chương {chapter}.",
      msgGood: "Rất chắc tay! Hãy xem lại giải thích cho các câu bị sai bên dưới nhé.",
      msgTryAgain:
        "Khởi đầu rất tốt — đọc kỹ phần giải thích và bấm vào link ôn lại bài học tương ứng nhé.",
      retakeBtn: "Làm lại bài",
      questionWord: "Câu",
      ofWord: "/",
      scenarioPrefix: "Tình huống:",
      spotOn: "Chuẩn xác!",
      takeaway: "Bài học kiến trúc:",
      reviewLesson: "Ôn lại bài này",
      moreToAnswerPrefix: "Còn",
      moreToAnswerSuffix: "câu nữa để chấm điểm bài kiểm tra.",
      allAnsweredPrompt: "Đã trả lời đủ 8 câu! Sẵn sàng xem kết quả chưa?",
      checkAnswersBtn: "Chấm điểm ngay",
    },
    cheatsheet: {
      badge: "Tài liệu ôn nhanh 1 trang",
      title: "Cheat Sheet Chương 1 — Toàn bộ Ý Chính Cần Nhớ",
      subtitle:
        "Ôn lại trọn vẹn cả chương 40 trang chỉ trong dưới 2 phút trước khi đi phỏng vấn hoặc review hệ thống.",
      printBtn: "In / Lưu PDF",
      quote: "“Không có giải pháp hoàn hảo; chỉ có những sự đánh đổi.”",
      quoteAuthor: "— Thomas Sowell, trích dẫn mở đầu DDIA Ấn bản 2, Chương 1",
      avoidPrefix: "Tránh bẫy:",
      openLesson: "Mở bài học & hình minh họa",
      matrixTitle: "Bảng Tra Cứu Nhanh: Khi Nào Chọn Phương Án Nào?",
      colAxis: "Trục quyết định",
      colOptA: "Chọn Phương án A khi...",
      colOptB: "Chọn Phương án B khi...",
      matrixRows: [
        {
          axis: "OLTP vs OLAP",
          aLabel: "OLTP:",
          aDesc: "Phục vụ user thật, truy vấn ít dòng theo ID, cần độ trễ mili-giây.",
          bLabel: "OLAP:",
          bDesc: "Quét hàng triệu dòng để làm dashboard BI, thống kê xu hướng, huấn luyện ML.",
        },
        {
          axis: "SoR vs Derived",
          aLabel: "System of Record:",
          aDesc: "Dữ liệu gốc tối quan trọng, tuyệt đối không được mất hay sai lệch.",
          bLabel: "Derived Data:",
          bDesc: "Cần đọc/tìm kiếm siêu nhanh và chấp nhận trễ đồng bộ vài mili-giây đến vài giây.",
        },
        {
          axis: "Cloud vs Self-Host",
          aLabel: "Cloud:",
          aDesc: "Team nhỏ, traffic lên xuống thất thường, cần ra mắt nhanh & co giãn tự động.",
          bLabel: "Self-Host:",
          bDesc: "Tải siêu lớn và đều đặn 24/7 khiến hóa đơn cloud quá đắt đỏ.",
        },
        {
          axis: "Single vs Distributed",
          aLabel: "Single-Node:",
          aDesc: "Dữ liệu nằm gọn trên 1 máy mạnh; giữ ACID đơn giản, dễ debug!",
          bLabel: "Distributed:",
          bDesc: "Vượt giới hạn 1 máy, cần sống sót khi sập server/datacenter, hoặc giảm độ trễ toàn cầu.",
        },
      ],
    },
    theme: {
      toLight: "Chuyển sang giao diện sáng",
      toDark: "Chuyển sang giao diện tối",
    },
  },
};

export type AccentColor = "blue" | "green" | "yellow" | "red" | "purple";

export interface BookChapter {
  number: number;
  part: "Part I: Foundations of Data Systems" | "Part II: Distributed Data" | "Part III: Derived Data";
  title: string;
  subtitle: string;
  available: boolean;
}

export interface AnalogyMapping {
  realWorld: string;
  architecture: string;
}

export interface CoreConcept {
  name: string;
  tag: string;
  summary: string;
  concreteExample: string;
}

export interface ComparisonRow {
  dimension: string;
  left: string;
  right: string;
  third?: string;
}

export interface Lesson {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  readTime: string;
  accent: AccentColor;
  oneLineTakeaway: string;
  tldr: string[];
  everydayAnalogy: {
    title: string;
    emoji: string;
    story: string;
    mappings: AnalogyMapping[];
  };
  coreConcepts: CoreConcept[];
  comparison?: {
    title: string;
    headers: [string, string, string] | [string, string, string, string];
    rows: ComparisonRow[];
  };
  realWorldCase: {
    companyContext: string;
    badChoice: string;
    goodChoice: string;
    whyItWorks: string;
  };
  mustRemember: string[];
  commonPitfall: {
    title: string;
    explanation: string;
  };
  diagramId:
    | "building-blocks"
    | "oltp-olap"
    | "sor-derived"
    | "cloud-separation"
    | "single-vs-distributed"
    | "law-privacy";
}

export interface Flashcard {
  id: string;
  lessonId: string;
  topic: string;
  front: string;
  back: string;
  memoryHook: string;
}

export interface QuizQuestion {
  id: string;
  lessonId: string;
  scenario: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LabScenario {
  id: string;
  name: string;
  tagline: string;
  description: string;
  userLoad: string;
  dataVolume: string;
  idealConfig: {
    workloadSplit: "shared-db" | "separate-olap";
    dataStrategy: "direct-reads" | "sor-plus-derived";
    hosting: "cloud-managed" | "self-hosted";
    topology: "single-node" | "distributed";
  };
  idealReasoning: string;
}

export const BOOK_CHAPTERS: BookChapter[] = [
  {
    number: 1,
    part: "Part I: Foundations of Data Systems",
    title: "Trade-Offs in Data Systems Architecture",
    subtitle: "OLTP vs OLAP, Systems of Record, Cloud vs Self-Host, Distribution & Law",
    available: true,
  },
  {
    number: 2,
    part: "Part I: Foundations of Data Systems",
    title: "Defining Nonfunctional Requirements",
    subtitle: "Reliability, Scalability, Maintainability & Latency Percentiles",
    available: false,
  },
  {
    number: 3,
    part: "Part I: Foundations of Data Systems",
    title: "Data Models and Query Languages",
    subtitle: "Relational, Document, Graph & Declarative Queries",
    available: false,
  },
  {
    number: 4,
    part: "Part I: Foundations of Data Systems",
    title: "Storage and Retrieval",
    subtitle: "LSM-Trees, B-Trees, Column Storage & Compression",
    available: false,
  },
  {
    number: 5,
    part: "Part I: Foundations of Data Systems",
    title: "Encoding and Evolution",
    subtitle: "JSON, Protobuf, Avro & Schema Compatibility",
    available: false,
  },
  {
    number: 6,
    part: "Part II: Distributed Data",
    title: "Replication",
    subtitle: "Leader-Follower, Multi-Leader & Leaderless Replication",
    available: false,
  },
  {
    number: 7,
    part: "Part II: Distributed Data",
    title: "Sharding",
    subtitle: "Key-Range, Hash Sharding & Rebalancing",
    available: false,
  },
  {
    number: 8,
    part: "Part II: Distributed Data",
    title: "Transactions",
    subtitle: "ACID, Weak Isolation Levels & Serializability",
    available: false,
  },
  {
    number: 9,
    part: "Part II: Distributed Data",
    title: "The Trouble with Distributed Systems",
    subtitle: "Faults, Unreliable Networks & Unreliable Clocks",
    available: false,
  },
  {
    number: 10,
    part: "Part II: Distributed Data",
    title: "Consistency and Consensus",
    subtitle: "Linearizability, Total Order Broadcast & Raft",
    available: false,
  },
  {
    number: 11,
    part: "Part III: Derived Data",
    title: "Batch Processing",
    subtitle: "Unix Philosophy, Spark, Dataflows & Lakehouses",
    available: false,
  },
  {
    number: 12,
    part: "Part III: Derived Data",
    title: "Stream Processing",
    subtitle: "Event Logs, Kafka, CDC & Stateful Streams",
    available: false,
  },
  {
    number: 13,
    part: "Part III: Derived Data",
    title: "A Philosophy of Streaming Systems",
    subtitle: "Unbundling Databases & End-to-End Correctness",
    available: false,
  },
  {
    number: 14,
    part: "Part III: Derived Data",
    title: "Doing the Right Thing",
    subtitle: "Data Ethics, Privacy & Building Responsible Systems",
    available: false,
  },
];

export const CHAPTER_1_LESSONS: Lesson[] = [
  {
    id: "thinking-in-tradeoffs",
    number: "1.1",
    shortTitle: "Thinking in Trade-Offs",
    title: "There Are No Perfect Databases — Only Trade-Offs",
    readTime: "4 min",
    accent: "blue",
    oneLineTakeaway:
      "Modern software is bottlenecked by data, not CPU speed — and great architecture means picking the right trade-offs for your workload, not chasing a mythical 'best' tool.",
    tldr: [
      "Data-intensive apps struggle with data volume, complexity, and speed of change — not raw mathematical computation.",
      "You rarely build data engines from scratch; you compose building blocks (databases, caches, search indexes, message queues, batch/stream processors) into one custom data system.",
      "Frontend (what users touch) and Backend (services + data stores) are increasingly connected — fast apps think about data flow end-to-end.",
      "Every architectural win has a price: optimizing for speed, scale, or flexibility almost always adds complexity or relaxes consistency.",
    ],
    everydayAnalogy: {
      title: "Running a Busy Neighborhood Restaurant",
      emoji: "🍜",
      story:
        "Imagine trying to cook 200 dinner orders using only ONE giant pot. Impossible! A real restaurant splits work across specialized tools: a walk-in fridge for long-term storage, a prep counter right next to the chef for instant access, a menu board for fast lookup, and paper order tickets so waiters don't have to stand around waiting while food cooks.",
      mappings: [
        { realWorld: "Dining room & waiter", architecture: "Frontend (Web / Mobile UI)" },
        { realWorld: "Walk-in pantry & ledger", architecture: "Database (durable storage)" },
        { realWorld: "Prep counter beside stove", architecture: "Cache (Redis — ultra-fast reads)" },
        { realWorld: "Printed menu index", architecture: "Search Index (Elasticsearch)" },
        { realWorld: "Order ticket rail", architecture: "Message Queue / Stream (Kafka)" },
      ],
    },
    coreConcepts: [
      {
        name: "Data-Intensive vs Compute-Intensive",
        tag: "Core Shift",
        summary:
          "Compute-intensive apps are limited by raw CPU math (e.g., 3D rendering, weather physics). Data-intensive apps are limited by moving, storing, querying, and keeping data consistent.",
        concreteExample:
          "Instagram, Uber, and Shopify rarely run heavy calculus — their hardest problem is serving millions of reads/writes per second without losing orders or showing stale data.",
      },
      {
        name: "You Are Now a Data Systems Architect",
        tag: "Big Idea",
        summary:
          "Once you glue PostgreSQL + Redis + Elasticsearch + Kafka together with application code, YOU have built a composite distributed data system — and you own the edge cases between them.",
        concreteExample:
          "When a user updates their profile photo, your backend must save to S3, update Postgres, invalidate the CDN/Redis cache, and notify the search index.",
      },
      {
        name: "Frontends & Backends Terminology",
        tag: "DDIA v2",
        summary:
          "Frontend code runs on the user's device (browser/phone) and focuses on responsiveness. Backend code runs on servers you control and enforces business rules, security, and shared state.",
        concreteExample:
          "Offline-capable apps like Notion or Figma keep a local copy on the frontend and sync changes with backend servers — blurring the line between the two.",
      },
    ],
    realWorldCase: {
      companyContext: "A growing food-delivery startup",
      badChoice:
        "Using only a single SQL database for live orders, fuzzy restaurant search, real-time rider GPS pings, AND executive revenue dashboards.",
      goodChoice:
        "Composing purpose-built components: Postgres for orders, Redis for live rider locations, Search index for restaurant discovery, and an analytics warehouse for finance.",
      whyItWorks:
        "Each tool handles the access pattern it was designed for, preventing a slow search or report from crashing live dinner checkouts.",
    },
    mustRemember: [
      "Thomas Sowell's quote opening DDIA v2: 'There are no solutions; there are only trade-offs.'",
      "No single database is best at fast transactions, full-text search, caching, and billion-row analytics all at once.",
      "Whenever you combine multiple data stores, your application code becomes responsible for keeping them in sync.",
    ],
    commonPitfall: {
      title: "Resume-Driven Architecture (Over-Engineering Early)",
      explanation:
        "Adding Kafka, Redis, Elasticsearch, and 12 microservices on Day 1 for 50 users creates massive operational pain. Start simple — add specialized building blocks only when a clear bottleneck justifies the trade-off.",
    },
    diagramId: "building-blocks",
  },
  {
    id: "oltp-vs-olap",
    number: "1.2",
    shortTitle: "OLTP vs OLAP",
    title: "Operational (OLTP) vs Analytical (OLAP) Systems",
    readTime: "6 min",
    accent: "green",
    oneLineTakeaway:
      "Never run giant business analytics queries on your live customer database — Operational (OLTP) and Analytical (OLAP) workloads want completely opposite storage layouts.",
    tldr: [
      "OLTP (Operational) serves live end-users: millions of tiny, fast reads & writes looking up a few records by key (milliseconds).",
      "OLAP (Analytical) serves business analysts & data scientists: scanning millions of rows across a few columns to calculate trends, sums, and averages.",
      "Data flows from OLTP → OLAP via ETL/ELT pipelines into Data Warehouses, Data Lakes, or modern Lakehouses.",
      "Row-oriented storage wins for OLTP; column-oriented storage wins for OLAP.",
    ],
    everydayAnalogy: {
      title: "Supermarket Cash Register vs Headquarters Finance Team",
      emoji: "🛒",
      story:
        "At a supermarket checkout, the cashier scans one barcode and needs the price in 0.1 seconds so the line keeps moving (OLTP). Meanwhile, headquarters wants to know 'Which shampoo brand grew fastest in rainy cities over the last 3 years?' (OLAP). If HQ locked up the cash register computer to crunch 3 years of receipts, every customer in line would walk out!",
      mappings: [
        { realWorld: "Checkout barcode scanner", architecture: "OLTP Database (Postgres, MySQL, DynamoDB)" },
        { realWorld: "Nightly copy of receipts to HQ", architecture: "ETL / ELT Pipeline (Airbyte, Fivetran, dbt)" },
        { realWorld: "HQ organized financial binder", architecture: "Data Warehouse (BigQuery, Snowflake)" },
        { realWorld: "Giant warehouse of raw boxes", architecture: "Data Lake (S3 / GCS + Parquet files)" },
      ],
    },
    coreConcepts: [
      {
        name: "OLTP — Online Transaction Processing",
        tag: "Live Users",
        summary:
          "Handles day-to-day application operations: placing an order, sending a message, updating a balance. Accesses a small number of rows via indexes with strict low latency.",
        concreteExample:
          "SELECT * FROM orders WHERE order_id = 98213; — returns 1 row in 2ms using a B-tree index.",
      },
      {
        name: "OLAP — Online Analytical Processing",
        tag: "Big Picture",
        summary:
          "Answers strategic questions by aggregating huge historical datasets. Queries touch millions of rows, usually reading only 3–4 columns out of 100.",
        concreteExample:
          "SELECT region, SUM(total_usd) FROM orders WHERE year = 2026 GROUP BY region; — scans 50M rows in 1.5s using columnar storage.",
      },
      {
        name: "Data Warehouse → Data Lake → Lakehouse",
        tag: "DDIA v2 Evolution",
        summary:
          "Warehouses store clean, structured SQL tables. Data Lakes dump cheap raw files (Parquet, JSON, images) into object storage (S3/GCS) for ML & analytics. Lakehouses (Apache Iceberg, Delta Lake) add database-style ACID transactions directly on top of cheap Data Lake files!",
        concreteExample:
          "A retail company lands raw clickstreams in S3 (Data Lake), manages tables with Apache Iceberg (Lakehouse), and lets BigQuery/Snowflake analysts query clean revenue metrics.",
      },
    ],
    comparison: {
      title: "OLTP vs OLAP at a Glance",
      headers: ["Dimension", "OLTP (Operational)", "OLAP (Analytical)"],
      rows: [
        {
          dimension: "Primary Users",
          left: "End-users & customer-facing apps",
          right: "Data analysts, executives, ML pipelines",
        },
        {
          dimension: "Read Pattern",
          left: "Small number of rows fetched by key",
          right: "Aggregations over millions/billions of rows",
        },
        {
          dimension: "Write Pattern",
          left: "Frequent random low-latency writes",
          right: "Bulk batch imports (ETL) or event streams",
        },
        {
          dimension: "Bottleneck",
          left: "Disk seeks, concurrency & lock contention",
          right: "Disk/network bandwidth & scan throughput",
        },
        {
          dimension: "Storage Layout",
          left: "Row-oriented (fast full-record fetch)",
          right: "Column-oriented (fast column sums + compression)",
        },
        {
          dimension: "Typical Tools",
          left: "PostgreSQL, MySQL, Spanner, DynamoDB",
          right: "BigQuery, Snowflake, ClickHouse, DuckDB",
        },
      ],
    },
    realWorldCase: {
      companyContext: "An e-commerce site during Black Friday",
      badChoice:
        "The marketing team connects Metabase directly to the primary production Postgres database and runs a 12-month cohort query.",
      goodChoice:
        "Stream changes out of Postgres into BigQuery/Snowflake (or Iceberg) and point all BI dashboards strictly at the OLAP system.",
      whyItWorks:
        "Analytical table scans eat CPU, RAM, and I/O. Separating OLAP protects checkout latency while giving analysts 100x faster columnar queries.",
    },
    mustRemember: [
      "OLTP = fast, small, live customer actions. OLAP = massive scans, historical insight, business decisions.",
      "Why Data Lakes became popular: object storage (S3/GCS) is dirt cheap and handles unstructured data (logs, images, ML datasets) that rigid warehouses struggle with.",
      "Lakehouse (Iceberg / Delta Lake) is DDIA v2's modern bridge: Data Lake storage costs + Data Warehouse reliability (ACID & schemas).",
    ],
    commonPitfall: {
      title: "Using a Read Replica as a Permanent Data Warehouse",
      explanation:
        "Pointing analytics at a Postgres read replica helps short-term, but row-oriented storage is still terribly slow at scanning 500 million rows — and long analytical queries can stall replication lag.",
    },
    diagramId: "oltp-olap",
  },
  {
    id: "system-of-record-vs-derived",
    number: "1.3",
    shortTitle: "Source of Truth vs Derived",
    title: "Systems of Record and Derived Data",
    readTime: "5 min",
    accent: "purple",
    oneLineTakeaway:
      "Keep ONE authoritative System of Record for truth, and treat caches, search indexes, and analytics as rebuildable Derived Data copies.",
    tldr: [
      "A System of Record (Source of Truth) holds the definitive, authoritative version of your data — every fact is stored cleanly once (normalized).",
      "Derived Data is any secondary view created by transforming or copying data from the System of Record: caches, full-text search indexes, materialized views, ML features.",
      "The golden test: if you accidentally delete a derived dataset, you can rebuild it from the System of Record. If you lose the System of Record, the data is gone forever!",
      "Keeping derived data fresh when the source changes is one of the hardest problems in data engineering (avoid naive dual-writes; prefer change logs / CDC).",
    ],
    everydayAnalogy: {
      title: "Official Passport Office vs Photocopies on Your Phone",
      emoji: "🛂",
      story:
        "The government civil registry is the System of Record for your legal name and citizenship. A photo of your passport on your phone, your airline profile, and your hotel check-in record are all Derived Data. They are super convenient and fast to show, and if you lose your phone you can always re-photo the real passport — but if you legally change your name, those copies are temporarily stale until updated!",
      mappings: [
        { realWorld: "Government Civil Registry", architecture: "System of Record (Primary DB / Event Log)" },
        { realWorld: "Photo of passport on phone", architecture: "Cache (Redis / CDN)" },
        { realWorld: "Airline loyalty directory", architecture: "Search Index / Denormalized Read View" },
        { realWorld: "Updating airline after name change", architecture: "Change Data Capture (CDC) / Propagation" },
      ],
    },
    coreConcepts: [
      {
        name: "System of Record (Source of Truth)",
        tag: "Authoritative",
        summary:
          "The single place where new data enters first and where conflicts are settled. Prioritizes durability, data integrity, and clear schema rules over specialized query tricks.",
        concreteExample:
          "Your banking ledger table in PostgreSQL or Spanner where every deposit and withdrawal is committed with ACID guarantees.",
      },
      {
        name: "Derived Data Systems",
        tag: "Read-Optimized",
        summary:
          "Redundant copies reshaped for a specific read pattern: fast key-value lookups (cache), typo-tolerant search (Elasticsearch), or pre-joined dashboard totals (materialized views).",
        concreteExample:
          "An e-commerce product's price lives in Postgres (SoR), is cached in Redis for 1ms page loads, indexed in Algolia for instant search, and aggregated in Snowflake for finance.",
      },
      {
        name: "The Synchronization Trap (Dual Writes vs CDC)",
        tag: "Critical Trade-Off",
        summary:
          "If your app code manually writes to Postgres AND Elasticsearch ('dual writes'), a crash halfway through or two concurrent updates arriving out of order will silently leave them permanently out of sync!",
        concreteExample:
          "Instead of dual writes, use Change Data Capture (like Debezium reading Postgres WAL into Kafka) so every derived system consumes the exact same ordered stream of changes.",
      },
    ],
    comparison: {
      title: "System of Record vs Derived Data",
      headers: ["Property", "System of Record", "Derived Data"],
      rows: [
        {
          dimension: "Role",
          left: "Authoritative source of truth",
          right: "Optimized secondary copy / view",
        },
        {
          dimension: "If Wiped Out",
          left: "Catastrophic permanent data loss",
          right: "Painful downtime, but 100% rebuildable",
        },
        {
          dimension: "Normalization",
          left: "Normalized (avoid contradictions)",
          right: "Denormalized (pre-joined for speed)",
        },
        {
          dimension: "Consistency",
          left: "Strongly consistent / authoritative",
          right: "Often eventually consistent (slight lag)",
        },
        {
          dimension: "Examples",
          left: "Primary SQL DB, immutable event ledger",
          right: "Redis cache, Elasticsearch, BigQuery, ML features",
        },
      ],
    },
    realWorldCase: {
      companyContext: "A ticket marketplace like StubHub",
      badChoice:
        "Allowing users to edit ticket prices directly in Elasticsearch or writing to both Postgres and Redis in parallel HTTP calls without ordering.",
      goodChoice:
        "All price edits commit strictly to Postgres (System of Record), which emits an ordered change log to update Redis and Elasticsearch asynchronously.",
      whyItWorks:
        "There is never confusion about which price is real — and if Elasticsearch gets corrupted, you simply replay the System of Record to rebuild the index cleanly.",
    },
    mustRemember: [
      "Always ask of any data store: 'Is this a System of Record or Derived Data?' Never blur the two.",
      "Derived data buys you massive read speed and query flexibility in exchange for storage redundancy and propagation lag (eventual consistency).",
      "Dual writes from app code are a notorious source of silent data corruption — prefer a single source of truth feeding derived systems via an ordered log.",
    ],
    commonPitfall: {
      title: "Accidental Split-Brain Truth",
      explanation:
        "When Team A writes user preferences to MongoDB and Team B updates user flags directly in Redis without syncing back, nobody knows which value is authoritative. Always designate one System of Record per piece of state.",
    },
    diagramId: "sor-derived",
  },
  {
    id: "cloud-vs-self-hosting",
    number: "1.4",
    shortTitle: "Cloud vs Self-Hosting",
    title: "Cloud Versus Self-Hosting & Cloud-Native Design",
    readTime: "6 min",
    accent: "yellow",
    oneLineTakeaway:
      "The cloud's real superpower isn't just renting VMs — it's elasticity, managed operations, and separating storage from compute so each scales independently.",
    tldr: [
      "Cloud shines for speed, spiky/unpredictable traffic (elasticity), global availability, and offloading tedious ops work (patching, backups, failover).",
      "Self-hosting (on-prem / colocation) shines at huge, steady, predictable workloads where cloud markups and egress fees get expensive, or when strict hardware/regulatory control is needed.",
      "Cloud-native architecture decouples Storage (cheap, durable object storage like S3/GCS) from Compute (stateless workers that spin up in seconds and scale to zero).",
      "Cloud services stack in layers (IaaS → Managed PaaS → Serverless SaaS): moving higher saves engineering time, but increases vendor lock-in and reduces low-level tuning.",
    ],
    everydayAnalogy: {
      title: "Taking Uber vs Buying Your Own Car",
      emoji: "🚗",
      story:
        "If you only ride occasionally — or need a tiny scooter on Tuesday and a giant van on Saturday — Uber (Cloud) is magical: instant elasticity, zero oil changes, pay only for miles driven. But if you drive 120 miles every single day on the exact same highway for 5 years (massive steady scale), buying your own car (Self-Hosting) costs a fraction as much!",
      mappings: [
        { realWorld: "Uber / Lyft on demand", architecture: "Serverless / Cloud Managed Services" },
        { realWorld: "Long-term car lease", architecture: "Reserved Cloud Instances / IaaS" },
        { realWorld: "Owning your own car + garage", architecture: "Self-Hosted Bare Metal / Colocation" },
        { realWorld: "Surge pricing during rain", architecture: "Cloud Egress & Variable Usage Bills" },
      ],
    },
    coreConcepts: [
      {
        name: "Separation of Storage and Compute",
        tag: "DDIA v2 Star Concept",
        summary:
          "Traditional databases glue CPU and disk together on the same server — if you need more storage, you also pay for idle CPU (and vice versa). Cloud-native systems store data in durable object storage (S3/GCS) and spin up stateless compute nodes on demand.",
        concreteExample:
          "Snowflake, BigQuery, Neon Postgres, and AWS Aurora let you store 50 TB cheaply while scaling compute from 0 nodes at 3 AM to 64 nodes during a Monday morning report.",
      },
      {
        name: "Layering of Cloud Services",
        tag: "Control vs Convenience",
        summary:
          "Cloud stacks from raw infrastructure (EC2 VMs, EBS disks) → managed engines (RDS, Cloud SQL, Managed Kafka) → fully serverless APIs (DynamoDB, BigQuery, Cloudflare R2). Higher layers cut ops toil dramatically.",
        concreteExample:
          "A 3-person startup shouldn't spend 40% of its week patching Linux kernels and testing Postgres failover scripts when RDS/Neon handles it automatically.",
      },
      {
        name: "Cloud Repatriation & FinOps Trade-Off",
        tag: "Cost Reality",
        summary:
          "Cloud bills grow linearly (or surprisingly!) with traffic, managed service margins, and cross-region network egress fees. Companies with massive, stable baseline traffic sometimes move back to owned hardware ('repatriation').",
        concreteExample:
          "37signals (Basecamp) famously saved millions by moving steady, predictable workloads off AWS onto owned servers — while startups with spiky traffic still win massively on cloud.",
      },
    ],
    comparison: {
      title: "Cloud Managed vs Self-Hosted Infrastructure",
      headers: ["Factor", "Cloud / Cloud-Native", "Self-Hosted / Bare Metal"],
      rows: [
        {
          dimension: "Upfront Cost",
          left: "$0 upfront — pay-as-you-go (OpEx)",
          right: "High hardware investment (CapEx)",
        },
        {
          dimension: "Spiky Traffic",
          left: "Auto-scales up & down in seconds",
          right: "Must buy for peak — idle most of the year",
        },
        {
          dimension: "Massive Steady Load",
          left: "Expensive long-term + egress fees",
          right: "Much cheaper unit economics at scale",
        },
        {
          dimension: "Operations Burden",
          left: "Vendor handles hardware, backups, HA",
          right: "Your SRE team owns every failed disk",
        },
        {
          dimension: "Vendor Lock-In",
          left: "Higher (especially proprietary SaaS)",
          right: "Low — full control of stack & network",
        },
      ],
    },
    realWorldCase: {
      companyContext: "A viral AI photo app that spikes 20x every weekend",
      badChoice:
        "Buying 50 physical servers in a datacenter sized for Saturday night peak traffic (leaving 90% of machines idle Monday–Friday).",
      goodChoice:
        "Storing photos in S3/R2 (cheap durable storage) and running auto-scaling cloud compute workers that scale down to near-zero on quiet weekdays.",
      whyItWorks:
        "Separating storage from compute matches costs to actual usage and lets the small engineering team focus on product features instead of hardware rack maintenance.",
    },
    mustRemember: [
      "Separation of storage and compute is the defining architectural shift of DDIA v2's cloud-native era.",
      "Cloud optimizes for engineering velocity and elasticity; self-hosting optimizes for predictable unit cost at huge steady scale.",
      "Watch out for hidden cloud costs: cross-AZ / internet egress fees and unoptimized always-on compute clusters.",
    ],
    commonPitfall: {
      title: "Lift-and-Shift Without Rethinking Architecture",
      explanation:
        "Simply running your old 24/7 monolithic database VM in the cloud ('lift-and-shift') gives you the worst of both worlds: high cloud rental prices WITHOUT elastic scaling or managed failover!",
    },
    diagramId: "cloud-separation",
  },
  {
    id: "distributed-vs-single-node",
    number: "1.5",
    shortTitle: "Distributed vs Single-Node",
    title: "Distributed Versus Single-Node Systems",
    readTime: "6 min",
    accent: "red",
    oneLineTakeaway:
      "Do NOT build a distributed system until a single machine truly cannot meet your scale, uptime, or global latency needs — distribution adds brutal complexity.",
    tldr: [
      "Today's single servers are monsters: 100+ CPU cores, terabytes of RAM, and ultra-fast NVMe SSDs handle far more traffic than most apps ever reach.",
      "Only 3 valid reasons force you to distribute: (1) Scalability beyond 1 machine, (2) Fault tolerance / high availability if a machine or datacenter dies, (3) Low latency across continents.",
      "Distributed systems suffer from partial failures: messages get delayed or dropped, clocks drift, and one node can freeze while others keep running.",
      "Microservices are primarily an organizational scaling tool (letting big teams deploy independently) — not a free performance boost!",
    ],
    everydayAnalogy: {
      title: "One Master Chef vs 10 Chefs Across 3 Buildings",
      emoji: "👨‍🍳",
      story:
        "One skilled chef in a spacious, modern kitchen (Single-Node / Scale-Up) never has miscommunication: they see every pan instantly at the speed of thought. Now imagine splitting the recipe across 10 chefs in 3 separate buildings (Distributed / Microservices): you can feed a whole stadium, YES — but now you need walkie-talkies (network), bike couriers (RPC latency), and emergency backup plans when Building B loses electricity!",
      mappings: [
        { realWorld: "Buying a bigger stove & fridge", architecture: "Vertical Scaling (Scale-Up)" },
        { realWorld: "Opening 10 kitchens across town", architecture: "Horizontal Scaling (Scale-Out / Sharding)" },
        { realWorld: "Walkie-talkie static / lost courier", architecture: "Network Partitions & Partial Failures" },
        { realWorld: "Different teams owning grill vs pastry", architecture: "Microservices (Organizational Scaling)" },
      ],
    },
    coreConcepts: [
      {
        name: "Scale-Up First (Single-Node Power)",
        tag: "Pragmatic Rule",
        summary:
          "On a single node, function calls take nanoseconds, memory is shared, ACID transactions are simple, and if it crashes, everything stops cleanly together. Vertical scaling goes surprisingly far!",
        concreteExample:
          "Stack Overflow famously served hundreds of millions of monthly page views on just a handful of beefy SQL Server machines — simple, blazing fast, and easy to debug.",
      },
      {
        name: "The 3 True Reasons to Distribute",
        tag: "When to Scale Out",
        summary:
          "(1) Data/traffic exceeds the biggest single server. (2) Fault tolerance: staying online even when a server or whole AWS Availability Zone catches fire. (3) Latency: keeping a replica in Tokyo and Frankfurt so users don't wait for light to cross the ocean.",
        concreteExample:
          "Even a small SaaS app usually runs at least a Primary + Standby replica across two availability zones for fault tolerance, even if 1 node could easily handle the traffic.",
      },
      {
        name: "Microservices, Serverless & HPC vs Cloud",
        tag: "DDIA v2 Insight",
        summary:
          "Microservices let 200 engineers ship without stepping on each other's code, trading simple local function calls for brittle network calls. Meanwhile, unlike Supercomputers (which pause and restart from checkpoints on failure), cloud data systems run on commodity hardware and MUST stay online continuously despite node failures.",
        concreteExample:
          "Splitting a 5-person startup app into 15 microservices turns a 1-file bug fix into a 4-service deployment nightmare with distributed tracing.",
      },
    ],
    comparison: {
      title: "Single-Node (Scale-Up) vs Distributed (Scale-Out)",
      headers: ["Dimension", "Single-Node System", "Distributed System"],
      rows: [
        {
          dimension: "Failure Mode",
          left: "Total failure (either works or doesn't)",
          right: "Partial failure (half-broken, ambiguous state)",
        },
        {
          dimension: "Transactions & Joins",
          left: "Fast, simple, rock-solid ACID",
          right: "Slow cross-node coordination or eventual consistency",
        },
        {
          dimension: "Availability",
          left: "Single point of failure during crash/reboot",
          right: "Survives machine & datacenter outages",
        },
        {
          dimension: "Latency",
          left: "Nanosecond local memory calls",
          right: "Millisecond network hops + tail latency",
        },
        {
          dimension: "Debugging",
          left: "One log file, one clock, easy stack trace",
          right: "Requires distributed tracing, skewed clocks",
        },
      ],
    },
    realWorldCase: {
      companyContext: "A 6-engineer B2B SaaS startup with 50 GB of data",
      badChoice:
        "Sharding their database into 8 regions and building 14 microservices 'so we are ready for Google scale.'",
      goodChoice:
        "Running a single modular monolith + managed Postgres (with an automated standby replica for high availability) and scaling the instance vertically as needed.",
      whyItWorks:
        "50 GB fits entirely in one machine's RAM! They get 99.95% uptime from the standby replica while avoiding years of distributed-system headaches.",
    },
    mustRemember: [
      "First rule of distributed systems: don't distribute unless you genuinely need Scale, Fault Tolerance, or Geo-Latency.",
      "Single-node systems fail completely; distributed systems fail PARTIALLY — and partial failure is what makes them hard.",
      "Microservices solve an organizational (team independence) problem, not a magic speed problem.",
    ],
    commonPitfall: {
      title: "The Distributed Monolith",
      explanation:
        "Splitting code into microservices that still must be deployed together and call each other synchronously in long chains gives you all the latency and failure modes of distributed systems with NONE of the team independence!",
    },
    diagramId: "single-vs-distributed",
  },
  {
    id: "law-and-society",
    number: "1.6",
    shortTitle: "Law, Privacy & Society",
    title: "Data Systems, Law, and Society",
    readTime: "5 min",
    accent: "blue",
    oneLineTakeaway:
      "Data isn't just bytes — laws like GDPR, data residency, and ethics directly constrain how you store, copy, delete, and protect data in your architecture.",
    tldr: [
      "Privacy laws (GDPR in Europe, CCPA in California, HIPAA in healthcare) give users legal rights to access, export, and DELETE their personal data.",
      "Deleting a user ('Right to be Forgotten') is architecturally hard when personal data has been copied into caches, analytics warehouses, event logs, backups, and ML models!",
      "Data Residency rules often require storing citizens' data physically inside their country/region — shaping your multi-region sharding design.",
      "The safest data is data you never collected: practice Data Minimization, encryption, and least-privilege access from Day 1.",
    ],
    everydayAnalogy: {
      title: "Borrowing a Friend's House Key",
      emoji: "🔑",
      story:
        "When a friend trusts you with their spare house key (their personal data), being responsible means: only borrow it for the exact reason they agreed to (purpose limitation), keep it in a locked drawer (encryption), don't secretly cut 5 spare copies for your neighbors (untracked derived data), and if they ask for their key back, return or destroy EVERY copy (right to deletion)!",
      mappings: [
        { realWorld: "Only asking for the key you need", architecture: "Data Minimization" },
        { realWorld: "Keeping it in a locked safe", architecture: "Encryption at Rest & In Transit" },
        { realWorld: "Tracking every spare copy made", architecture: "Data Lineage & Governance" },
        { realWorld: "Returning/destroying all copies", architecture: "GDPR Right to Erasure / Crypto-Shredding" },
      ],
    },
    coreConcepts: [
      {
        name: "Why Deletion Is Hard in Modern Data Systems",
        tag: "Architecture Reality",
        summary:
          "Deleting one row in Postgres is easy — until you realize that user's email also sits in Kafka logs, S3 Parquet files, Elasticsearch indexes, 30-day database backups, and Snowflake!",
        concreteExample:
          "Smart pattern: Crypto-Shredding — encrypt each user's PII with a unique per-user key stored in a Key Vault. When they request deletion, destroy their key, making all historical copies unreadable!",
      },
      {
        name: "Data Residency & Sovereignty",
        tag: "Global Design",
        summary:
          "Regulations in the EU, India, China, and financial/health sectors restrict where personal data can physically live or cross borders.",
        concreteExample:
          "A global SaaS app pins EU customers to a Frankfurt database shard and US customers to Virginia, keeping PII inside each region while only sharing anonymized metrics globally.",
      },
      {
        name: "Data as a Toxic Asset & Societal Impact",
        tag: "DDIA v2 Ethics",
        summary:
          "Companies used to hoard every byte 'just in case.' Today, unnecessary sensitive data is a liability (breach fines, lawsuits, lost trust). Moreover, biased data feeds biased automated decisions (loans, hiring, policing).",
        concreteExample:
          "Instead of storing raw credit card numbers yourself, tokenize them through Stripe/Adyen so a database breach cannot expose card numbers.",
      },
    ],
    realWorldCase: {
      companyContext: "A health-tracking app expanding from the US to Europe",
      badChoice:
        "Logging raw user emails, GPS coordinates, and medical symptoms into plain-text analytics logs shipped to a single US bucket with infinite retention.",
      goodChoice:
        "Separating PII into a regional encrypted vault (EU data stays in EU), using anonymous user IDs in analytics/logs, and setting automatic retention expiry policies.",
      whyItWorks:
        "Analytics remains super useful while GDPR deletion requests take seconds (just erase the PII mapping) and data breaches carry drastically lower blast radius.",
    },
    mustRemember: [
      "Architecture must plan for data DELETION and data RESIDENCY early — retrofitting them onto 20 derived data stores later is excruciating.",
      "Data minimization is your best defense: you can never leak, misuse, or get fined for sensitive data you didn't store.",
      "Separate PII (Personally Identifiable Information) from analytical events using anonymous IDs or crypto-shredding.",
    ],
    commonPitfall: {
      title: "Dumping Personal Data Into Application Logs",
      explanation:
        "Printing `console.log(user)` with emails, addresses, or tokens sends sensitive PII straight into third-party log aggregators where it is nearly impossible to find and delete later.",
    },
    diagramId: "law-privacy",
  },
];

export const CHAPTER_1_FLASHCARDS: Flashcard[] = [
  {
    id: "fc-1",
    lessonId: "thinking-in-tradeoffs",
    topic: "Core Philosophy",
    front: "What makes modern applications 'data-intensive' rather than 'compute-intensive'?",
    back: "Their primary bottleneck is the amount of data, the complexity of data, and the speed at which data changes — not raw CPU processing power.",
    memoryHook: "Think Instagram & Uber, not 3D raytracing.",
  },
  {
    id: "fc-2",
    lessonId: "thinking-in-tradeoffs",
    topic: "Composite Systems",
    front: "Why does DDIA say application developers are now 'data systems architects'?",
    back: "Because no single tool handles every need, you glue together databases, caches, search indexes, and queues — creating a custom distributed data system whose consistency you must manage.",
    memoryHook: "Postgres + Redis + Elasticsearch = YOUR custom data system.",
  },
  {
    id: "fc-3",
    lessonId: "oltp-vs-olap",
    topic: "OLTP vs OLAP",
    front: "What is the key access-pattern difference between OLTP and OLAP?",
    back: "OLTP fetches or updates a small number of rows by key with millisecond latency (live users). OLAP scans millions of rows across a few columns to compute aggregates (analysts).",
    memoryHook: "Cash register barcode scan (OLTP) vs HQ quarterly report (OLAP).",
  },
  {
    id: "fc-4",
    lessonId: "oltp-vs-olap",
    topic: "Storage Layout",
    front: "Why do OLTP databases prefer row storage while OLAP warehouses prefer columnar storage?",
    back: "OLTP reads/writes whole records at once (row storage keeps all fields together). OLAP aggregates just 2–3 columns across millions of rows (column storage skips unneeded columns and compresses hugely).",
    memoryHook: "Whole customer receipt = Row. Sum of one column = Columnar.",
  },
  {
    id: "fc-5",
    lessonId: "oltp-vs-olap",
    topic: "Lakehouse",
    front: "What problem does a Data Lakehouse (e.g., Apache Iceberg, Delta Lake) solve?",
    back: "It combines the low cost and flexibility of a Data Lake (raw files on object storage like S3/GCS) with the reliability, schemas, and ACID transactions of a Data Warehouse.",
    memoryHook: "Lake prices + Warehouse manners.",
  },
  {
    id: "fc-6",
    lessonId: "system-of-record-vs-derived",
    topic: "System of Record",
    front: "What is the quick litmus test to tell a System of Record apart from Derived Data?",
    back: "Ask: 'If this store were completely wiped out today, could we rebuild it from another store?' Yes = Derived Data. No = System of Record.",
    memoryHook: "Official passport (SoR) vs photo on your phone (Derived).",
  },
  {
    id: "fc-7",
    lessonId: "system-of-record-vs-derived",
    topic: "Syncing Data",
    front: "Why are application-level 'dual writes' (writing to Postgres AND Elasticsearch in your API) dangerous?",
    back: "If one write fails or two concurrent updates arrive in opposite orders, the two systems silently drift out of sync permanently. Using a change log / CDC avoids this.",
    memoryHook: "Two simultaneous writes = race conditions & silent drift.",
  },
  {
    id: "fc-8",
    lessonId: "cloud-vs-self-hosting",
    topic: "Cloud-Native",
    front: "What is 'Separation of Storage and Compute' and why is it a big deal in DDIA v2?",
    back: "Data lives durably in cheap object storage (S3/GCS), while stateless compute nodes scale up or down to zero independently — eliminating over-provisioning and speeding up recovery.",
    memoryHook: "Big cheap pantry (S3) + hire chefs only during dinner rush (Compute).",
  },
  {
    id: "fc-9",
    lessonId: "cloud-vs-self-hosting",
    topic: "Cloud Trade-Off",
    front: "When does self-hosting (or cloud repatriation) make more financial sense than cloud managed services?",
    back: "When you have massive, predictable, steady baseline traffic where long-term cloud rental margins and network egress fees outweigh the cost of buying hardware and running an ops team.",
    memoryHook: "Daily 120-mile commuter buys a car; occasional traveler takes Uber.",
  },
  {
    id: "fc-10",
    lessonId: "distributed-vs-single-node",
    topic: "Distribution",
    front: "What are the ONLY 3 compelling reasons to move from a single-node system to a distributed system?",
    back: "1) Scalability beyond one machine's limits, 2) Fault tolerance / high availability (surviving node/zone crashes), and 3) Geographic low latency (putting data physically close to global users).",
    memoryHook: "Scale, Survival, and Speed-of-light.",
  },
  {
    id: "fc-11",
    lessonId: "distributed-vs-single-node",
    topic: "Microservices",
    front: "What is the primary real-world benefit of Microservices — and its biggest hidden cost?",
    back: "Benefit: Organizational scalability (independent teams deploying on their own schedules). Cost: Network latency, partial failures, complex debugging, and harder cross-service data consistency.",
    memoryHook: "Microservices scale TEAMS, not magically CPU speed.",
  },
  {
    id: "fc-12",
    lessonId: "law-and-society",
    topic: "Privacy & Deletion",
    front: "How does 'Crypto-Shredding' help fulfill GDPR 'Right to be Forgotten' requests across backups and derived stores?",
    back: "Encrypt each user's PII with a unique per-user encryption key. When deletion is requested, destroy that key — rendering every historical backup and copy cryptographically unreadable.",
    memoryHook: "Throw away the lock's only key instead of hunting down 100 safes.",
  },
];

export const CHAPTER_1_QUIZ: QuizQuestion[] = [
  {
    id: "q-1",
    lessonId: "oltp-vs-olap",
    scenario:
      "Your SaaS checkout database (PostgreSQL) suddenly slows from 15ms to 8 seconds every Monday at 9:00 AM.",
    question:
      "You discover the VP of Sales runs a BI dashboard joining 40 million historical order rows every Monday morning on the primary DB. What is the textbook DDIA architectural fix?",
    options: [
      "Add 15 more B-tree indexes to every column in PostgreSQL",
      "Replicate/ETL order data into a dedicated columnar OLAP warehouse (e.g., BigQuery/Snowflake) for dashboards",
      "Move the checkout transactions into an S3 Data Lake",
      "Cache the entire 40-million-row table in the browser's localStorage",
    ],
    correctIndex: 1,
    explanation:
      "Analytical (OLAP) full-table scans starve operational (OLTP) transactions of I/O and cache memory. Separating OLAP into a columnar warehouse isolates checkout traffic and speeds up analytics dramatically.",
  },
  {
    id: "q-2",
    lessonId: "system-of-record-vs-derived",
    scenario:
      "A junior engineer suggests saving user product reviews directly to Elasticsearch so search is instant, and then running a cron job every hour to copy them into PostgreSQL.",
    question: "Why is this architecture risky according to the System of Record principle?",
    options: [
      "Elasticsearch cannot store text fields longer than 256 characters",
      "It treats a read-optimized search index (derived data) as the System of Record, risking data loss and sync bugs",
      "PostgreSQL is strictly an OLAP warehouse and cannot store reviews",
      "Cron jobs are illegal under GDPR",
    ],
    correctIndex: 1,
    explanation:
      "Write authoritative truth to your System of Record (PostgreSQL) first, then derive the Elasticsearch search index from it. That way, if Elasticsearch ever needs re-indexing or suffers corruption, you can safely rebuild it.",
  },
  {
    id: "q-3",
    lessonId: "distributed-vs-single-node",
    scenario:
      "A 4-person startup is launching an MVP expected to have 2,000 users and 5 GB of total data in its first year.",
    question: "Which architectural choice aligns best with DDIA v2's trade-off mindset?",
    options: [
      "Shard data across 12 globally distributed nodes and split into 10 microservices on Day 1",
      "Build a clean modular app backed by a single managed Postgres database (with automated standby backup for HA)",
      "Buy 8 bare-metal servers in a private datacenter to avoid cloud bills",
      "Avoid databases completely and write raw files to an HPC supercomputer",
    ],
    correctIndex: 1,
    explanation:
      "5 GB fits effortlessly in memory on a single server! Avoiding premature distribution lets a 4-person team move fast with simple ACID transactions, while a managed standby handles fault tolerance.",
  },
  {
    id: "q-4",
    lessonId: "cloud-vs-self-hosting",
    scenario:
      "Your analytics workload runs heavy queries for 2 hours every morning and sits completely idle for the other 22 hours of the day, while storing 80 TB of historical clickstream data.",
    question: "Which cloud-native architectural pattern saves the most money here?",
    options: [
      "Coupling 80 TB of local SSD disks directly to 32 always-on database VMs",
      "Separation of storage and compute: store the 80 TB in cheap object storage (S3/GCS) and spin up compute only for those 2 hours",
      "Moving all 80 TB into Redis RAM",
      "Running analytics on the user's mobile phone frontend",
    ],
    correctIndex: 1,
    explanation:
      "Separating storage from compute lets you pay tiny object-storage fees for the 80 TB 24/7 while scaling compute up for 2 hours and down to zero for the remaining 22 hours!",
  },
  {
    id: "q-5",
    lessonId: "system-of-record-vs-derived",
    scenario:
      "Your API endpoint updates a user's username by running `await db.updateUser()` immediately followed by `await searchIndex.updateUser()`. Occasionally, two fast edits leave Postgres with 'Alice_2' while Search shows 'Alice_1' forever.",
    question: "What classic problem did you just hit, and how do you fix it?",
    options: [
      "Columnar compression bug — switch to CSV files",
      "Dual-write race condition — replace dual writes with Change Data Capture (CDC) / an ordered event log from the System of Record",
      "Lack of microservices — split the API into 5 smaller services",
      "Cloud lock-in — move to bare metal",
    ],
    correctIndex: 1,
    explanation:
      "Concurrent dual writes can arrive at the two stores in different orders (or partially fail mid-request). Capturing changes from the System of Record's ordered log (CDC) guarantees derived systems apply updates in the exact right sequence.",
  },
  {
    id: "q-6",
    lessonId: "distributed-vs-single-node",
    scenario:
      "A team of 150 engineers works on one giant codebase and spends half their week resolving merge conflicts and waiting in a 4-hour deployment queue.",
    question: "How does DDIA v2 view adopting Microservices in this specific situation?",
    options: [
      "A legitimate trade-off: microservices trade runtime simplicity for organizational scalability so independent teams can ship safely",
      "Guaranteed to make every API request 10x faster automatically",
      "Completely free of operational downsides",
      "Only useful if you have more than 100 TB of data",
    ],
    correctIndex: 0,
    explanation:
      "Microservices are primarily an organizational architecture trade-off: they unlock independent deployments for large engineering orgs, at the cost of network latency, partial failures, and operational complexity.",
  },
  {
    id: "q-7",
    lessonId: "law-and-society",
    scenario:
      "A European customer invokes their GDPR 'Right to Erasure', asking you to delete all their personal data. Your data currently lives in Postgres, Kafka, Elasticsearch, and 90-day S3 backups.",
    question: "Which architectural approach makes compliance clean and realistic?",
    options: [
      "Manually unzip and edit 90 days of immutable backup files by hand",
      "Tell the customer backups don't count and ignore derived copies",
      "Isolate PII behind anonymous user IDs and encrypt per-user PII with destroyable keys (crypto-shredding) + automated deletion pipelines",
      "Stop taking database backups altogether",
    ],
    correctIndex: 2,
    explanation:
      "Keeping analytics anonymous via IDs and isolating/encrypting PII with per-user keys (crypto-shredding) lets you fulfill erasure cleanly without breaking immutable backups or historical aggregate metrics.",
  },
  {
    id: "q-8",
    lessonId: "oltp-vs-olap",
    scenario:
      "Your data team loves the cheap pricing of storing Parquet files in S3 (Data Lake), but complains that concurrent writes corrupt tables and there's no easy way to update/delete rows for GDPR.",
    question: "What modern architecture from DDIA v2 directly addresses this gap?",
    options: [
      "A Data Lakehouse (using open table formats like Apache Iceberg or Delta Lake on object storage)",
      "Replacing S3 with an in-memory Redis cache",
      "Storing everything in browser cookies",
      "Moving analytics back onto the production OLTP login server",
    ],
    correctIndex: 0,
    explanation:
      "Lakehouse table formats like Apache Iceberg and Delta Lake add ACID transactions, schema evolution, and row-level deletes right on top of cheap Data Lake object storage.",
  },
];

export const LAB_SCENARIOS: LabScenario[] = [
  {
    id: "coffee-startup",
    name: "Local Coffee Chain MVP",
    tagline: "3 engineers • 15 stores • 2 GB data",
    description:
      "Mobile ordering app + loyalty points for a regional coffee chain. Modest traffic, small team that needs to ship fast.",
    userLoad: "150 req/min",
    dataVolume: "2 GB",
    idealConfig: {
      workloadSplit: "shared-db",
      dataStrategy: "direct-reads",
      hosting: "cloud-managed",
      topology: "single-node",
    },
    idealReasoning:
      "Keep it dead simple! At 2 GB and 150 req/min, a single managed cloud Postgres database handles everything effortlessly. Don't pay the complexity tax of OLAP warehouses, caches, or distributed clusters yet.",
  },
  {
    id: "flash-commerce",
    name: "Global E-Commerce Flash Sales",
    tagline: "45 engineers • Spiky 50x traffic • 12 TB data",
    description:
      "Millions of shoppers browse product catalogs, search with typos, buy during Black Friday spikes, while finance runs live margin analytics.",
    userLoad: "40,000 req/sec peak",
    dataVolume: "12 TB",
    idealConfig: {
      workloadSplit: "separate-olap",
      dataStrategy: "sor-plus-derived",
      hosting: "cloud-managed",
      topology: "distributed",
    },
    idealReasoning:
      "Classic full DDIA stack: separate OLAP so finance dashboards never freeze checkout, use Postgres/Spanner as System of Record + Redis/Search as derived views for browsing speed, Cloud elasticity for 50x flash spikes, and distributed replicas for global uptime.",
  },
  {
    id: "steady-telemetry",
    name: "Massive Steady IoT Telemetry Co.",
    tagline: "90 engineers • Flat 24/7 ingestion • 400 TB data",
    description:
      "Industrial factory sensors stream identical steady volume 24 hours a day, 365 days a year. Cloud egress & VM bills just hit $12M/year.",
    userLoad: "250,000 events/sec steady",
    dataVolume: "400 TB",
    idealConfig: {
      workloadSplit: "separate-olap",
      dataStrategy: "sor-plus-derived",
      hosting: "self-hosted",
      topology: "distributed",
    },
    idealReasoning:
      "Because load is huge AND completely predictable 24/7, self-hosting (or hybrid repatriation) slashes unit costs dramatically — while distributed storage + dedicated OLAP analytics handle 400 TB cleanly.",
  },
  {
    id: "b2b-saas",
    name: "Growing B2B HR Analytics SaaS",
    tagline: "12 engineers • 800 companies • 40 GB data",
    description:
      "Companies manage employee records (OLTP) and executives love running heavy multi-year workforce diversity & payroll reports (OLAP).",
    userLoad: "1,200 req/min",
    dataVolume: "40 GB",
    idealConfig: {
      workloadSplit: "separate-olap",
      dataStrategy: "sor-plus-derived",
      hosting: "cloud-managed",
      topology: "single-node",
    },
    idealReasoning:
      "40 GB fits easily on a single-node managed OLTP primary (with automated standby), so skip complex sharding — BUT do offload heavy multi-year executive reports into a separate OLAP store and cache hot lookups!",
  },
];

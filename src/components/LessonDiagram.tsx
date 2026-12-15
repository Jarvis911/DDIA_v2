"use client";

import React, { useState } from "react";
import {
  Database,
  Zap,
  Search,
  Layers,
  Server,
  Cloud,
  HardDrive,
  Cpu,
  ShieldCheck,
  KeyRound,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  ArrowRight,
  Trash2,
  Smartphone,
  Sparkles,
} from "lucide-react";
import type { Lesson } from "@/data/chapter1";
import type { Lang } from "@/data/i18n";

interface LessonDiagramProps {
  diagramId: Lesson["diagramId"];
  lang: Lang;
}

export function LessonDiagram({ diagramId, lang }: LessonDiagramProps) {
  switch (diagramId) {
    case "building-blocks":
      return <BuildingBlocksDiagram lang={lang} />;
    case "oltp-olap":
      return <OltpOlapDiagram lang={lang} />;
    case "sor-derived":
      return <SorDerivedDiagram lang={lang} />;
    case "cloud-separation":
      return <CloudSeparationDiagram lang={lang} />;
    case "single-vs-distributed":
      return <SingleVsDistributedDiagram lang={lang} />;
    case "law-privacy":
      return <LawPrivacyDiagram lang={lang} />;
  }
}

/* 1.1 Composite Data System Interactive Flow */
function BuildingBlocksDiagram({ lang }: { lang: Lang }) {
  const [activeFlow, setActiveFlow] = useState<"read" | "search" | "order">("order");
  const isVi = lang === "vi";

  const flows = {
    order: {
      label: isVi ? "Đặt hàng (Ghi)" : "Place Order (Write)",
      description: isVi
        ? "Khi chốt đơn: ghi bền vững vào Primary Database, xóa cache cũ ở Redis, và đẩy sự kiện vào Stream Queue để gửi hóa đơn & thống kê."
        : "Checkout writes durably to the Primary Database, invalidates stale Cache entries, and publishes an event to the Stream Queue for receipts & analytics.",
      active: ["db", "cache", "queue"],
    },
    read: {
      label: isVi ? "Xem sản phẩm (Đọc nhanh)" : "Open Product Page (Fast Read)",
      description: isVi
        ? "Chọc vào Cache (Redis) trước để trả kết quả trong 1ms! Chỉ khi cache trống (cache miss) mới hỏi xuống Primary Database."
        : "Hits the Cache first for a 1ms response! Only falls back to the Primary Database on a cache miss.",
      active: ["cache"],
    },
    search: {
      label: isVi ? "Tìm kiếm mờ (Search)" : "Typo-Tolerant Search",
      description: isVi
        ? "Đi thẳng tới Search Index (Elasticsearch/Algolia) — công cụ chuyên trị tìm kiếm văn bản có dấu & chịu lỗi chính tả."
        : "Routes directly to the Search Index (Elasticsearch/Algolia) built specifically for fuzzy text matching.",
      active: ["search"],
    },
  };

  const current = flows[activeFlow];

  const blocks = [
    { id: "db", label: "Database", sub: "PostgreSQL", icon: Database, color: "var(--g-blue)", bg: "var(--g-blue-bg)" },
    { id: "cache", label: "Cache", sub: "Redis (1ms)", icon: Zap, color: "var(--g-yellow-text)", bg: "var(--g-yellow-bg)" },
    { id: "search", label: "Search Index", sub: "Elasticsearch", icon: Search, color: "var(--g-green)", bg: "var(--g-green-bg)" },
    { id: "queue", label: "Event Stream", sub: "Kafka / Queue", icon: Layers, color: "var(--g-purple)", bg: "var(--g-purple-bg)" },
  ];

  return (
    <div className="m3-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--g-blue)]">
            {isVi ? "Sơ đồ Tương tác" : "Interactive Diagram"}
          </span>
          <h4 className="font-display text-base font-semibold text-[var(--text-primary)] mt-0.5">
            {isVi
              ? "Cách App hiện đại ghép các khối Hệ thống Dữ liệu"
              : "How Modern Apps Compose Data Building Blocks"}
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5 bg-[var(--surface-container)] p-1 rounded-full">
          {(Object.keys(flows) as Array<keyof typeof flows>).map((key) => (
            <button
              key={key}
              onClick={() => setActiveFlow(key)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                activeFlow === key
                  ? "bg-[var(--g-blue)] text-[var(--g-on-primary)] shadow-sm"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {flows[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[150px_auto_1fr] items-center gap-4">
        <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-hairline)] text-center">
          <div className="w-10 h-10 rounded-full bg-[var(--g-blue-bg)] text-[var(--g-blue)] flex items-center justify-center mb-2">
            <Smartphone className="w-5 h-5" />
          </div>
          <div className="text-sm font-semibold text-[var(--text-primary)]">Frontend</div>
          <div className="text-xs text-[var(--text-secondary)]">Web / Mobile App</div>
        </div>

        <div className="hidden md:flex flex-col items-center gap-1 text-[var(--text-muted)]">
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[var(--surface-container)]">
            API
          </span>
          <ArrowRight className="w-5 h-5 text-[var(--g-blue)]" />
        </div>

        <div className="p-4 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--surface-subtle)]/60">
          <div className="text-xs font-medium text-[var(--text-secondary)] mb-3 flex items-center justify-between">
            <span>
              {isVi
                ? "Backend (Hệ thống dữ liệu ghép của bạn)"
                : "Backend (Your Custom Composite Data System)"}
            </span>
            <span className="font-mono text-[11px] text-[var(--g-blue)]">
              {isVi
                ? `chạm ${current.active.length} kho`
                : `${current.active.length} store${current.active.length > 1 ? "s" : ""} hit`}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {blocks.map((block) => {
              const Icon = block.icon;
              const isActive = current.active.includes(block.id);
              return (
                <div
                  key={block.id}
                  className={`p-3 rounded-xl border transition-all duration-200 flex items-center gap-3 ${
                    isActive
                      ? "bg-[var(--surface-elevated)] border-[var(--g-blue)] shadow-sm scale-[1.01]"
                      : "bg-[var(--surface-canvas)]/50 border-[var(--border-hairline)] opacity-45"
                  }`}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: block.bg, color: block.color }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
                      {block.label}
                    </div>
                    <div className="text-[11px] text-[var(--text-secondary)] truncate">
                      {block.sub}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm bg-[var(--g-blue-bg)]/60 text-[var(--g-blue-text)] px-4 py-2.5 rounded-xl">
        {current.description}
      </p>
    </div>
  );
}

/* 1.2 Row vs Column Storage Interactive Visualizer */
function OltpOlapDiagram({ lang }: { lang: Lang }) {
  const [mode, setMode] = useState<"oltp" | "olap">("oltp");
  const isVi = lang === "vi";

  const rows = [
    { id: "#101", customer: "Maya", item: "Espresso", price: "$4.50", city: "Tokyo" },
    { id: "#102", customer: "Liam", item: "Matcha", price: "$6.00", city: "London" },
    { id: "#103", customer: "Sofia", item: "Croissant", price: "$5.25", city: "Paris" },
    { id: "#104", customer: "Noah", item: "Latte", price: "$5.50", city: "Berlin" },
  ];

  return (
    <div className="m3-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--g-green)]">
            {isVi ? "Mô phỏng Trực quan" : "Interactive Visualizer"}
          </span>
          <h4 className="font-display text-base font-semibold text-[var(--text-primary)] mt-0.5">
            {isVi
              ? "Vì sao OLTP lưu theo Dòng còn OLAP lưu theo Cột"
              : "Why OLTP Uses Row Storage & OLAP Uses Columnar Storage"}
          </h4>
        </div>
        <div className="flex gap-1.5 bg-[var(--surface-container)] p-1 rounded-full">
          <button
            onClick={() => setMode("oltp")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
              mode === "oltp"
                ? "bg-[var(--g-blue)] text-[var(--g-on-primary)] shadow-sm"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {isVi ? "OLTP: Lấy đơn hàng #102" : "OLTP: Fetch Order #102"}
          </button>
          <button
            onClick={() => setMode("olap")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
              mode === "olap"
                ? "bg-[var(--g-green)] text-[var(--g-on-primary)] shadow-sm"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {isVi ? "OLAP: Tính tổng cột price" : "OLAP: SUM(price) Across All Orders"}
          </button>
        </div>
      </div>

      <div className="font-mono text-xs px-3.5 py-2.5 rounded-xl bg-[var(--surface-container)] text-[var(--text-primary)] mb-4 overflow-x-auto">
        {mode === "oltp" ? (
          <span>
            <strong className="text-[var(--g-blue)]">SELECT</strong> *{" "}
            <strong className="text-[var(--g-blue)]">FROM</strong> orders{" "}
            <strong className="text-[var(--g-blue)]">WHERE</strong> id = &apos;#102&apos;;
          </span>
        ) : (
          <span>
            <strong className="text-[var(--g-green)]">SELECT</strong> SUM(price){" "}
            <strong className="text-[var(--g-green)]">FROM</strong> orders;{" "}
            <span className="text-[var(--text-muted)]">
              {isVi ? "-- bỏ qua 4 cột không dùng!" : "-- skips 4 unused columns!"}
            </span>
          </span>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-[var(--border-hairline)] text-[var(--text-muted)]">
              {["id", "customer", "item", "price", "city"].map((col) => (
                <th
                  key={col}
                  className={`py-2 px-3 font-mono font-semibold ${
                    mode === "olap" && col === "price"
                      ? "bg-[var(--g-green-bg)] text-[var(--g-green-text)] rounded-t-lg"
                      : ""
                  }`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const highlightRow = mode === "oltp" && r.id === "#102";
              return (
                <tr
                  key={r.id}
                  className={`border-b border-[var(--border-hairline)] last:border-0 transition-colors ${
                    highlightRow ? "bg-[var(--g-blue-bg)]" : ""
                  }`}
                >
                  {(["id", "customer", "item", "price", "city"] as const).map((col) => {
                    const highlightCol = mode === "olap" && col === "price";
                    return (
                      <td
                        key={col}
                        className={`py-2.5 px-3 transition-all ${
                          highlightRow
                            ? "font-semibold text-[var(--g-blue-text)]"
                            : highlightCol
                              ? "bg-[var(--g-green-bg)] font-semibold text-[var(--g-green-text)]"
                              : "text-[var(--text-secondary)] opacity-55"
                        }`}
                      >
                        {r[col]}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] bg-[var(--surface-subtle)] p-3.5 rounded-xl border border-[var(--border-hairline)]">
        <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-[var(--g-blue)]" />
        <span>
          {mode === "oltp"
            ? isVi
              ? "Lưu trữ theo Dòng xếp toàn bộ thông tin của Đơn #102 sát cạnh nhau trên ổ đĩa, nên lấy trọn đơn hàng chỉ tốn 1 lần tra đĩa (~2ms)."
              : "Row storage stores all fields of Order #102 side-by-side on disk, so reading the entire customer order takes 1 quick disk lookup (~2ms)."
            : isVi
              ? "Lưu trữ theo Cột gom toàn bộ giá trị 'price' lại một chỗ! Hệ thống OLAP chỉ đọc đúng cột màu xanh lá và bỏ qua customer, item, city — giảm hơn 80% lượng đọc ổ đĩa."
              : "Columnar storage stores all 'price' values together! The OLAP engine reads ONLY the green column and ignores customer, item, and city — cutting disk I/O by 80%+."}
        </span>
      </div>
    </div>
  );
}

/* 1.3 System of Record -> CDC -> Derived Data Simulator */
function SorDerivedDiagram({ lang }: { lang: Lang }) {
  const isVi = lang === "vi";
  const [price, setPrice] = useState(50);
  const [cachePrice, setCachePrice] = useState<number | null>(50);
  const [searchPrice, setSearchPrice] = useState(50);
  const [syncing, setSyncing] = useState(false);
  const [phase, setPhase] = useState<"synced" | "propagating" | "wiped" | "rebuilt">("synced");

  const handleUpdatePrice = () => {
    const nextPrice = price === 50 ? 39 : 50;
    setPrice(nextPrice);
    setSyncing(true);
    setPhase("propagating");
    setTimeout(() => {
      setCachePrice(nextPrice);
      setSearchPrice(nextPrice);
      setSyncing(false);
      setPhase("synced");
    }, 900);
  };

  const handleWipeCache = () => {
    setCachePrice(null);
    setPhase("wiped");
  };

  const handleRebuildCache = () => {
    setCachePrice(price);
    setPhase("rebuilt");
  };

  const statusMsg = (() => {
    if (phase === "propagating") {
      return isVi
        ? `Đã commit giá $${price} vào System of Record (Postgres). Đang lan truyền qua CDC log...`
        : `Committed $${price} to System of Record (Postgres). Propagating via CDC log...`;
    }
    if (phase === "wiped") {
      return isVi
        ? "Đã xóa sạch Redis Cache! Không mất 1 byte dữ liệu gốc nào — vì Postgres là System of Record, ta luôn dựng lại Redis được."
        : "Redis Cache wiped! Zero data lost — because Postgres is the System of Record, we can rebuild Redis anytime.";
    }
    if (phase === "rebuilt") {
      return isVi
        ? `Đã dựng lại Redis Cache sạch sẽ từ System of Record ($${price})!`
        : `Redis Cache rebuilt cleanly from System of Record ($${price})!`;
    }
    return isVi
      ? `Mọi kho dữ liệu phái sinh đều khớp với System of Record ($${price}).`
      : `All derived stores match the System of Record ($${price}).`;
  })();

  return (
    <div className="m3-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--g-purple)]">
            {isVi ? "Mô phỏng Đồng bộ" : "Interactive Simulation"}
          </span>
          <h4 className="font-display text-base font-semibold text-[var(--text-primary)] mt-0.5">
            {isVi
              ? "Lan truyền từ System of Record sang Derived Data"
              : "System of Record vs Derived Data Propagation"}
          </h4>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleUpdatePrice}
            disabled={syncing}
            className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[var(--g-blue)] hover:bg-[var(--g-blue-hover)] text-[var(--g-on-primary)] transition-colors cursor-pointer disabled:opacity-60"
          >
            {isVi
              ? `Đổi giá ($${price} → $${price === 50 ? 39 : 50})`
              : `Edit Price ($${price} → $${price === 50 ? 39 : 50})`}
          </button>
          {cachePrice !== null ? (
            <button
              onClick={handleWipeCache}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[var(--g-red-bg)] text-[var(--g-red-text)] hover:opacity-90 transition-opacity cursor-pointer flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" /> {isVi ? "Xóa sạch Redis" : "Wipe Redis Cache"}
            </button>
          ) : (
            <button
              onClick={handleRebuildCache}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[var(--g-green-bg)] text-[var(--g-green-text)] hover:opacity-90 transition-opacity cursor-pointer flex items-center gap-1"
            >
              <RefreshCw className="w-3.5 h-3.5" /> {isVi ? "Dựng lại Cache từ SoR" : "Rebuild Cache from SoR"}
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4">
        <div className="p-4 rounded-2xl border-2 border-[var(--g-purple)] bg-[var(--g-purple-bg)]/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--g-purple-text)]">
              System of Record
            </span>
            <Database className="w-4 h-4 text-[var(--g-purple)]" />
          </div>
          <div className="font-display font-semibold text-[var(--text-primary)]">
            Primary PostgreSQL
          </div>
          <div className="mt-2 font-mono text-sm px-3 py-1.5 rounded-lg bg-[var(--surface-canvas)] border border-[var(--border-hairline)] flex justify-between">
            <span className="text-[var(--text-secondary)]">jacket_price:</span>
            <span className="font-bold text-[var(--g-purple-text)]">${price}</span>
          </div>
          <p className="text-[11px] text-[var(--text-secondary)] mt-2">
            {isVi
              ? "Nguồn chân lý duy nhất. Mất là mất vĩnh viễn."
              : "Single source of truth. Never rebuildable if lost."}
          </p>
        </div>

        <div className="flex flex-col items-center justify-center text-center">
          <div
            className={`px-2.5 py-1 rounded-full text-[11px] font-mono border transition-all ${
              syncing
                ? "bg-[var(--g-yellow-bg)] text-[var(--g-yellow-text)] border-[var(--g-yellow)] animate-pulse"
                : "bg-[var(--surface-container)] text-[var(--text-secondary)] border-[var(--border-hairline)]"
            }`}
          >
            {syncing ? (isVi ? "Đang đẩy CDC..." : "CDC Streaming...") : "CDC Event Log"}
          </div>
          <ArrowRight className="w-5 h-5 text-[var(--text-muted)] my-1 hidden md:block" />
        </div>

        <div className="space-y-3">
          <div className="p-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[var(--g-yellow-text)]" />
                {isVi ? "Redis Cache (Phái sinh)" : "Redis Cache (Derived)"}
              </span>
              <span
                className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${
                  cachePrice === null
                    ? "bg-[var(--g-red-bg)] text-[var(--g-red-text)]"
                    : cachePrice === price
                      ? "bg-[var(--g-green-bg)] text-[var(--g-green-text)]"
                      : "bg-[var(--g-yellow-bg)] text-[var(--g-yellow-text)]"
                }`}
              >
                {cachePrice === null
                  ? isVi
                    ? "TRỐNG (Dựng lại được)"
                    : "EMPTY (Rebuildable)"
                  : `$${cachePrice}`}
              </span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
                <Search className="w-3.5 h-3.5 text-[var(--g-green)]" />
                {isVi ? "Elasticsearch (Phái sinh)" : "Elasticsearch (Derived)"}
              </span>
              <span
                className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${
                  searchPrice === price
                    ? "bg-[var(--g-green-bg)] text-[var(--g-green-text)]"
                    : "bg-[var(--g-yellow-bg)] text-[var(--g-yellow-text)]"
                }`}
              >
                ${searchPrice}{" "}
                {searchPrice !== price && (isVi ? "(Đang trễ)" : "(Lagging)")}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 text-xs sm:text-sm px-4 py-2.5 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-hairline)] text-[var(--text-secondary)]">
        <strong className="text-[var(--text-primary)]">
          {isVi ? "Trạng thái: " : "Status: "}
        </strong>
        {statusMsg}
      </div>
    </div>
  );
}

/* 1.4 Separation of Storage and Compute Interactive Slider */
function CloudSeparationDiagram({ lang }: { lang: Lang }) {
  const isVi = lang === "vi";
  const [trafficMultiplier, setTrafficMultiplier] = useState(2);

  const activeWorkers = trafficMultiplier;
  const idleServersTraditional = Math.max(0, 8 - trafficMultiplier);

  return (
    <div className="m3-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--g-yellow-text)]">
            {isVi ? "Mô phỏng Co giãn Cloud" : "Interactive Elasticity Lab"}
          </span>
          <h4 className="font-display text-base font-semibold text-[var(--text-primary)] mt-0.5">
            {isVi
              ? "Tách rời Lưu trữ & Tính toán khi Traffic tăng vọt"
              : "Separation of Storage & Compute Under Traffic Spikes"}
          </h4>
        </div>
        <span className="font-mono text-xs px-3 py-1 rounded-full bg-[var(--g-blue-bg)] text-[var(--g-blue-text)] font-semibold">
          {isVi ? "Lưu lượng:" : "Traffic Load:"} {trafficMultiplier}x{" "}
          {trafficMultiplier <= 2
            ? isVi
              ? "(3 giờ sáng vắng)"
              : "(Quiet 3 AM)"
            : trafficMultiplier <= 5
              ? isVi
                ? "(Ngày thường)"
                : "(Normal Day)"
              : isVi
                ? "(Đỉnh Flash Sale!)"
                : "(Flash Sale Peak!)"}
        </span>
      </div>

      <div className="mb-5">
        <label className="text-xs text-[var(--text-secondary)] flex justify-between mb-1.5">
          <span>
            {isVi
              ? "Kéo thanh tải traffic (1x đêm vắng → 8x giờ cao điểm):"
              : "Slide traffic load (1x quiet night → 8x peak spike):"}
          </span>
          <span className="font-mono">
            {isVi ? `Cần ${trafficMultiplier} node tính toán` : `${trafficMultiplier} compute units needed`}
          </span>
        </label>
        <input
          type="range"
          min={1}
          max={8}
          value={trafficMultiplier}
          onChange={(e) => setTrafficMultiplier(Number(e.target.value))}
          className="w-full accent-[var(--g-blue)] cursor-pointer"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
              <Server className="w-4 h-4 text-[var(--text-muted)]" />
              {isVi ? "Kiểu cũ Gắn cứng (Mua cho đỉnh)" : "Traditional Coupled (Buy for Peak)"}
            </span>
            <span className="text-[11px] font-mono text-[var(--g-red-text)]">
              {isVi ? "Trả tiền cả 8/8 máy" : "Paying for 8/8 nodes"}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: 8 }).map((_, i) => {
              const busy = i < trafficMultiplier;
              return (
                <div
                  key={i}
                  className={`p-2 rounded-lg text-center border text-[11px] font-mono transition-all ${
                    busy
                      ? "bg-[var(--g-blue-bg)] border-[var(--g-blue)] text-[var(--g-blue-text)]"
                      : "bg-[var(--surface-canvas)] border-dashed border-[var(--border-strong)] text-[var(--text-muted)]"
                  }`}
                >
                  <div>CPU+SSD</div>
                  <div className="text-[10px]">
                    {busy ? (isVi ? "Chạy" : "Busy") : isVi ? "Rảnh $$" : "Idle $$"}
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-[var(--text-secondary)]">
            {idleServersTraditional > 0
              ? isVi
                ? `${idleServersTraditional} máy chủ đắt tiền đang ngồi chơi — nhưng bạn vẫn phải trả tiền để không bị sập lúc cao điểm.`
                : `${idleServersTraditional} expensive servers sit idle right now — but you still pay for them so peak traffic won't crash.`
              : isVi
                ? "Đang chạm trần 8/8 máy! Muốn mở rộng thêm phải copy dữ liệu sang máy mới cực chậm."
                : "At peak load, all 8 machines are maxed out! Scaling further requires slow manual data rebalancing."}
          </p>
        </div>

        <div className="p-4 rounded-2xl border border-[var(--g-blue)]/40 bg-[var(--g-blue-bg)]/25">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
              <Cloud className="w-4 h-4 text-[var(--g-blue)]" />
              {isVi ? "Cloud-Native (Tách rời)" : "Cloud-Native (Separated)"}
            </span>
            <span className="text-[11px] font-mono text-[var(--g-green-text)]">
              {isVi
                ? `Chỉ trả tiền ${activeWorkers} worker đang chạy`
                : `Paying for ${activeWorkers} active workers`}
            </span>
          </div>

          <div className="mb-2.5">
            <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5 flex items-center gap-1">
              <Cpu className="w-3 h-3" />{" "}
              {isVi ? "Compute không trạng thái (Tự co giãn)" : "Stateless Compute (Scales Independently)"}
            </div>
            <div className="grid grid-cols-4 gap-2 min-h-[46px]">
              {Array.from({ length: activeWorkers }).map((_, i) => (
                <div
                  key={i}
                  className="p-2 rounded-lg text-center bg-[var(--g-green-bg)] border border-[var(--g-green)] text-[var(--g-green-text)] text-[11px] font-mono"
                >
                  Worker {i + 1}
                </div>
              ))}
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-[var(--surface-canvas)] border border-[var(--border-hairline)] flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--text-primary)] flex items-center gap-1.5">
              <HardDrive className="w-4 h-4 text-[var(--g-blue)]" />
              {isVi ? "Kho Object Storage dùng chung (S3/GCS)" : "Shared Object Storage (S3 / GCS)"}
            </span>
            <span className="font-mono text-[11px] text-[var(--text-secondary)]">
              50 TB • $0.02/GB
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 1.5 Single-Node vs Distributed Partial Failure Visualizer */
function SingleVsDistributedDiagram({ lang }: { lang: Lang }) {
  const isVi = lang === "vi";
  const [faultInjected, setFaultInjected] = useState(false);

  return (
    <div className="m3-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--g-red)]">
            {isVi ? "So sánh Kiểu Lỗi" : "Failure Mode Comparison"}
          </span>
          <h4 className="font-display text-base font-semibold text-[var(--text-primary)] mt-0.5">
            {isVi
              ? "Lỗi Toàn phần rõ ràng vs Lỗi Bán phần mập mờ"
              : "Clean Total Failure vs Messy Partial Failure"}
          </h4>
        </div>
        <button
          onClick={() => setFaultInjected(!faultInjected)}
          className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
            faultInjected
              ? "bg-[var(--g-green)] text-[var(--g-on-primary)]"
              : "bg-[var(--g-red)] text-[var(--g-on-primary)]"
          }`}
        >
          {faultInjected ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5" />{" "}
              {isVi ? "Khôi phục bình thường" : "Restore Healthy State"}
            </>
          ) : (
            <>
              <AlertTriangle className="w-3.5 h-3.5" />{" "}
              {isVi ? "Giả lập Sập máy / Đứt mạng" : "Simulate Crash / Network Glitch"}
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
          <div className="text-xs font-semibold text-[var(--text-primary)] mb-3">
            {isVi ? "Hệ thống 1 Máy (Single-Node)" : "Single-Node Server"}
          </div>
          <div
            className={`p-4 rounded-xl border text-center transition-all ${
              faultInjected
                ? "bg-[var(--g-red-bg)] border-[var(--g-red)] text-[var(--g-red-text)]"
                : "bg-[var(--g-green-bg)] border-[var(--g-green)] text-[var(--g-green-text)]"
            }`}
          >
            <Server className="w-6 h-6 mx-auto mb-1.5" />
            <div className="font-semibold text-sm">
              {faultInjected
                ? isVi
                  ? "NGỪNG HẲN (Lỗi toàn phần rõ ràng)"
                  : "DOWN (Clean Total Crash)"
                : isVi
                  ? "KHỎE MẠNH (Nhất quán 100%)"
                  : "HEALTHY (100% Consistent)"}
            </div>
            <div className="text-xs mt-1 opacity-90">
              {faultInjected
                ? isVi
                  ? "Phát hiện ngay lập tức, không mơ hồ — nhưng người dùng bị gián đoạn cho tới khi khởi động lại."
                  : "Easy to detect, zero ambiguity — but users experience downtime until reboot."
                : isVi
                  ? "Gọi hàm trong RAM chỉ tốn nano-giây, giao dịch ACID cực kỳ đơn giản."
                  : "Local RAM calls in nanoseconds, simple ACID transactions."}
            </div>
          </div>
        </div>

        <div className="p-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
          <div className="text-xs font-semibold text-[var(--text-primary)] mb-3">
            {isVi ? "Cụm Phân tán 3 Máy (Distributed)" : "3-Node Distributed Cluster"}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { name: "Node A", status: "healthy" },
              { name: "Node B", status: faultInjected ? "partitioned" : "healthy" },
              { name: "Node C", status: "healthy" },
            ].map((node) => (
              <div
                key={node.name}
                className={`p-3 rounded-xl border text-center transition-all ${
                  node.status === "partitioned"
                    ? "bg-[var(--g-yellow-bg)] border-[var(--g-yellow)] text-[var(--g-yellow-text)]"
                    : "bg-[var(--g-green-bg)] border-[var(--g-green)] text-[var(--g-green-text)]"
                }`}
              >
                <div className="text-xs font-bold">{node.name}</div>
                <div className="text-[11px] mt-1">
                  {node.status === "partitioned"
                    ? isVi
                      ? "Im lặng ??"
                      : "No Reply ??"
                    : "Online"}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-[var(--text-secondary)]">
            {faultInjected
              ? isVi
                ? "Lỗi bán phần! App vẫn sống nhờ Node A & C — nhưng Node B đã chết hẳn hay chỉ bị nghẽn dây mạng? Xử lý sự mập mờ này là lý do hệ phân tán rất khó."
                : "Partial failure! The app stays UP via Nodes A & C — but did Node B crash, or is its network cable merely slow? Handling that ambiguity is why distributed systems are hard."
              : isVi
                ? "Cả 3 máy đồng bộ qua mạng, sẵn sàng gánh hộ nhau nếu có 1 máy đột ngột hỏng."
                : "All 3 nodes stay synchronized over the network, ready to absorb a machine outage."}
          </p>
        </div>
      </div>
    </div>
  );
}

/* 1.6 Crypto-Shredding GDPR Deletion Visualizer */
function LawPrivacyDiagram({ lang }: { lang: Lang }) {
  const isVi = lang === "vi";
  const [shredded, setShredded] = useState(false);

  const copies = [
    { name: "Primary Postgres", plain: "alice@example.com", cipher: "0x9fA2#kL!88cQ" },
    { name: "Kafka Event Log", plain: "alice@example.com", cipher: "0x9fA2#kL!88cQ" },
    { name: "BigQuery Warehouse", plain: "alice@example.com", cipher: "0x9fA2#kL!88cQ" },
    { name: isVi ? "Backup S3 30 ngày" : "30-Day S3 Backup", plain: "alice@example.com", cipher: "0x9fA2#kL!88cQ" },
  ];

  return (
    <div className="m3-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--g-blue)]">
            {isVi ? "Mẫu Kiến trúc Bảo mật" : "Privacy Architecture Pattern"}
          </span>
          <h4 className="font-display text-base font-semibold text-[var(--text-primary)] mt-0.5">
            {isVi
              ? "Xóa dữ liệu GDPR bằng kỹ thuật Crypto-Shredding"
              : "GDPR “Right to be Forgotten” via Crypto-Shredding"}
          </h4>
        </div>
        <button
          onClick={() => setShredded(!shredded)}
          className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
            shredded
              ? "bg-[var(--g-blue)] text-[var(--g-on-primary)]"
              : "bg-[var(--g-red)] text-[var(--g-on-primary)]"
          }`}
        >
          {shredded ? (
            <>
              <RefreshCw className="w-3.5 h-3.5" />{" "}
              {isVi ? "Khôi phục demo" : "Reset Demo User"}
            </>
          ) : (
            <>
              <KeyRound className="w-3.5 h-3.5" />{" "}
              {isVi ? "Hủy Khóa mã hóa của Alice" : "Delete Alice's Encryption Key"}
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 items-center">
        <div
          className={`p-4 rounded-2xl border-2 text-center transition-all ${
            shredded
              ? "bg-[var(--g-red-bg)] border-[var(--g-red)] text-[var(--g-red-text)]"
              : "bg-[var(--g-blue-bg)] border-[var(--g-blue)] text-[var(--g-blue-text)]"
          }`}
        >
          <KeyRound className="w-6 h-6 mx-auto mb-1.5" />
          <div className="text-xs font-bold uppercase tracking-wide">Key Vault (KMS)</div>
          <div className="font-mono text-xs mt-1.5 px-2 py-1 rounded bg-[var(--surface-canvas)] text-[var(--text-primary)]">
            {shredded
              ? isVi
                ? "ĐÃ HỦY KHÓA"
                : "KEY DESTROYED"
              : "key_user_42 = active"}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {copies.map((copy) => (
            <div
              key={copy.name}
              className="p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] flex items-center justify-between gap-2"
            >
              <div>
                <div className="text-xs font-semibold text-[var(--text-primary)]">
                  {copy.name}
                </div>
                <div
                  className={`font-mono text-[11px] mt-0.5 ${
                    shredded ? "text-[var(--text-muted)] line-through" : "text-[var(--g-blue-text)]"
                  }`}
                >
                  {shredded ? copy.cipher : copy.plain}
                </div>
              </div>
              <ShieldCheck
                className={`w-4 h-4 shrink-0 ${
                  shredded ? "text-[var(--g-green)]" : "text-[var(--text-muted)]"
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs sm:text-sm text-[var(--text-secondary)] bg-[var(--surface-subtle)] p-3.5 rounded-xl border border-[var(--border-hairline)]">
        {shredded
          ? isVi
            ? "Đã hủy khóa! Toàn bộ bản sao trên Postgres, Kafka, BigQuery và cả bản backup S3 30 ngày bất biến lập tức trở thành mã rác vĩnh viễn không thể đọc — không cần giải nén sửa từng file backup."
            : "Key destroyed! Every single copy across Postgres, Kafka, BigQuery, and immutable 30-day S3 backups is now permanently unreadable gibberish — without touching immutable archive files."
          : isVi
            ? "Bấm 'Hủy Khóa mã hóa của Alice' để xem cách các hệ thống dữ liệu thông minh xóa thông tin cá nhân xuyên suốt mọi bản log và backup chỉ trong vài mili-giây."
            : "Click 'Delete Alice's Encryption Key' to see how smart data systems erase PII across immutable logs and backups in milliseconds."}
      </p>
    </div>
  );
}

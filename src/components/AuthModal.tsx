"use client";

import React, { useState } from "react";
import { X, Mail, Lock, User, Loader2, Cloud, AlertCircle } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import type { Lang } from "@/data/i18n";

interface AuthModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onSuccess: () => void;
}

export function AuthModal({ open, lang, onClose, onSuccess }: AuthModalProps) {
  const isVi = lang === "vi";
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (mode === "signup") {
        const res = await authClient.signUp.email({
          email: email.trim(),
          password,
          name: name.trim() || email.trim().split("@")[0],
        });
        if (res.error) {
          setError(
            res.error.message ||
              (isVi ? "Không thể tạo tài khoản. Vui lòng thử lại." : "Could not create account.")
          );
          setLoading(false);
          return;
        }
      } else {
        const res = await authClient.signIn.email({
          email: email.trim(),
          password,
        });
        if (res.error) {
          setError(
            res.error.message ||
              (isVi ? "Email hoặc mật khẩu chưa đúng." : "Invalid email or password.")
          );
          setLoading(false);
          return;
        }
      }

      setLoading(false);
      setPassword("");
      onSuccess();
      onClose();
    } catch {
      setError(
        isVi
          ? "Không thể kết nối máy chủ xác thực. Vui lòng thử lại."
          : "Could not reach authentication server. Please try again."
      );
      setLoading(false);
    }
  };

  const handleClose = () => {
    setError(null);
    setPassword("");
    onClose();
  };

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl bg-[var(--surface-elevated)] border border-[var(--border-strong)] shadow-2xl overflow-hidden"
      >
        {/* Top bar */}
        <div className="px-6 pt-6 pb-4 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-hairline)] grid grid-cols-2 gap-1 p-2 shrink-0">
              <span className="rounded-full bg-[#4285F4]" />
              <span className="rounded-full bg-[#EA4335]" />
              <span className="rounded-full bg-[#FBBC05]" />
              <span className="rounded-full bg-[#34A853]" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                {mode === "signin"
                  ? isVi
                    ? "Đăng nhập tài khoản"
                    : "Sign in to DDIA v2"
                  : isVi
                    ? "Tạo tài khoản học tập"
                    : "Create your study account"}
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                {isVi
                  ? "Lưu & đồng bộ tiến độ học trên mọi thiết bị"
                  : "Save & sync your study progress across devices"}
              </p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-1.5 rounded-full hover:bg-[var(--surface-hover)] text-[var(--text-muted)] cursor-pointer"
            aria-label={isVi ? "Đóng" : "Close"}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Segmented Mode Switcher */}
        <div className="px-6 mb-4">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-[var(--surface-container)]">
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setError(null);
              }}
              className={`py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                mode === "signin"
                  ? "bg-[var(--g-blue)] text-[var(--g-on-primary)] shadow-xs"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {isVi ? "Đăng nhập" : "Sign in"}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setError(null);
              }}
              className={`py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                mode === "signup"
                  ? "bg-[var(--g-blue)] text-[var(--g-on-primary)] shadow-xs"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {isVi ? "Tạo tài khoản" : "Create account"}
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 pb-6 space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-[var(--g-red-bg)] text-[var(--g-red-text)] text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {mode === "signup" && (
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                {isVi ? "Tên hiển thị" : "Display name"}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isVi ? "VD: Minh Trí" : "e.g. Alex Chen"}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--g-blue)]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
              Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--g-blue)]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
              {isVi ? "Mật khẩu" : "Password"}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                minLength={6}
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isVi ? "Tối thiểu 6 ký tự" : "At least 6 characters"}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--g-blue)]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full bg-[var(--g-blue)] hover:bg-[var(--g-blue-hover)] text-[var(--g-on-primary)] text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60 shadow-xs"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {mode === "signin"
              ? isVi
                ? "Đăng nhập & Đồng bộ"
                : "Sign in & Sync"
              : isVi
                ? "Tạo tài khoản miễn phí"
                : "Create free account"}
          </button>

          <div className="p-3 rounded-xl bg-[var(--g-blue-bg)]/50 text-[11px] text-[var(--g-blue-text)] flex items-start gap-2">
            <Cloud className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              {isVi
                ? "Tiến độ học hiện có trên trình duyệt sẽ tự động gộp vào tài khoản của bạn sau khi đăng nhập."
                : "Any progress you already made as a guest on this browser will automatically merge into your account."}
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}

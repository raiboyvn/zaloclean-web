"use client";

import { useEffect, useRef, useState } from "react";
import { DOWNLOAD_PAGE_URL, INSTALLER_SIZE } from "@/lib/release";

type Status = "idle" | "copied" | "error";

function legacyCopy(text: string): boolean {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}

/**
 * CTA cho màn hình nhỏ (< md): ứng dụng chỉ chạy trên Windows PC nên thay vì tải
 * file .exe trên điện thoại, cho người dùng chia sẻ / sao chép link trang tải
 * để mở lại trên máy tính.
 */
export default function MobileShareCta({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function flash(next: Status) {
    setStatus(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 4000);
  }

  async function handleShare() {
    const shareData = {
      title: "Zalo Clean cho Windows",
      text: "Link tải Zalo Clean — mở trên máy tính Windows để cài đặt:",
      url: DOWNLOAD_PAGE_URL,
    };

    if (typeof navigator.share === "function") {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        // Người dùng tự đóng bảng chia sẻ: không làm gì thêm.
        if (err instanceof DOMException && err.name === "AbortError") return;
      }
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(DOWNLOAD_PAGE_URL);
        flash("copied");
        return;
      }
    } catch {
      // Rơi xuống cách sao chép cũ bên dưới.
    }
    flash(legacyCopy(DOWNLOAD_PAGE_URL) ? "copied" : "error");
  }

  return (
    <div className={`md:hidden bg-surface-container-lowest hairline-all p-4 ${className}`}>
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="material-symbols-outlined text-[22px] text-blue-electric mt-0.5"
        >
          desktop_windows
        </span>
        <div>
          <p className="font-heading text-sm font-bold text-ink-black">
            Ứng dụng dành cho Windows PC
          </p>
          <p className="mt-0.5 text-xs text-on-surface-variant leading-relaxed">
            Gửi link sang máy tính để tải bộ cài ({INSTALLER_SIZE}) cho Windows 10/11 64-bit.
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={handleShare}
        className="mt-3.5 w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-ink-black hover:bg-midnight text-white font-heading text-xs uppercase tracking-widest font-semibold btn-offset-hover"
      >
        <span aria-hidden="true" className="material-symbols-outlined text-[18px]">share</span>
        <span>Chia sẻ link tải</span>
      </button>
      <p role="status" aria-live="polite" className="mt-2 min-h-[1.25rem] text-xs font-semibold text-center">
        {status === "copied" && <span className="text-ink-black">Đã sao chép link</span>}
        {status === "error" && (
          <span className="text-on-surface-variant">
            Không sao chép được, hãy mở {DOWNLOAD_PAGE_URL.replace("https://", "")} trên máy tính.
          </span>
        )}
      </p>
    </div>
  );
}

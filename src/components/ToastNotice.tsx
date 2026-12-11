"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import { useStore } from "@/lib/store-context";

export function ToastNotice() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: "fixed",
        bottom: 24,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 140,
        background: "rgba(7, 17, 31, 0.96)",
        color: "#ffffff",
        border: "1px solid var(--border-cyan)",
        borderRadius: 999,
        padding: "11px 20px",
        fontSize: 13,
        fontWeight: 600,
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        boxShadow: "0 18px 46px rgba(0, 0, 0, 0.45)",
      }}
    >
      <CheckCircle2 size={16} color="var(--cyan)" />
      <span>{toastMessage}</span>
    </div>
  );
}

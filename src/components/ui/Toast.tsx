"use client";

import { useEffect } from "react";

export default function Toast({
  message,
  open,
  onClose,
}: {
  message: string;
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const id = setTimeout(onClose, 3000);
    return () => clearTimeout(id);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed bottom-4 right-4 z-50 animate-[toast_0.2s_ease] rounded-xl bg-[#0F172A] px-4 py-3 text-sm text-white shadow-lg">
      {message}
    </div>
  );
}

"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/buildWhatsAppUrl";

type Props = {
  message: string;
  disabled?: boolean;
};

export default function WhatsAppButton({ message, disabled }: Props) {
  const href = buildWhatsAppUrl(message);

  const base =
    "inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-lg font-semibold text-white shadow-md transition-colors";

  if (disabled) {
    return (
      <button
        type="button"
        disabled
        className={`${base} bg-gray-300 dark:bg-gray-700 cursor-not-allowed`}
      >
        <MessageCircle className="w-5 h-5" />
        Open in WhatsApp
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} bg-emerald-500 hover:bg-emerald-600`}
    >
      <MessageCircle className="w-5 h-5" />
      Open in WhatsApp
    </a>
  );
}

"use client";

type Props = {
  message: string;
};

export default function QuotePreview({ message }: Props) {
  return (
    <div className="rounded-2xl bg-[#e5ddd5] dark:bg-gray-800 p-4 sm:p-6 min-h-[280px]">
      <div className="max-w-md ml-auto">
        <div className="relative bg-[#dcf8c6] dark:bg-emerald-900/40 text-gray-900 dark:text-gray-100 rounded-lg px-4 py-3 shadow-sm">
          <pre className="font-sans text-sm whitespace-pre-wrap break-words leading-relaxed">
            {message}
          </pre>
          <div className="mt-1 text-[10px] text-gray-500 dark:text-gray-400 text-right">
            preview
          </div>
        </div>
      </div>
    </div>
  );
}

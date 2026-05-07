"use client";

import type { QuoteInput } from "@/lib/generateQuote";

type Props = {
  value: QuoteInput;
  onChange: (next: QuoteInput) => void;
};

export default function QuoteForm({ value, onChange }: Props) {
  const set = <K extends keyof QuoteInput>(key: K, v: QuoteInput[K]) =>
    onChange({ ...value, [key]: v });

  const inputClass =
    "w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent";

  const labelClass =
    "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      aria-label="Quote details"
    >
      <div>
        <label htmlFor="customerName" className={labelClass}>
          Customer name <span className="text-red-500">*</span>
        </label>
        <input
          id="customerName"
          type="text"
          required
          value={value.customerName}
          onChange={(e) => set("customerName", e.target.value)}
          placeholder="Jane Doe"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="productName" className={labelClass}>
          Product / service <span className="text-red-500">*</span>
        </label>
        <input
          id="productName"
          type="text"
          required
          value={value.productName}
          onChange={(e) => set("productName", e.target.value)}
          placeholder="Website design"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="price" className={labelClass}>
          Price (USD) <span className="text-red-500">*</span>
        </label>
        <input
          id="price"
          type="number"
          inputMode="decimal"
          min="0"
          step="0.01"
          required
          value={value.price}
          onChange={(e) => set("price", e.target.value)}
          placeholder="499"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="notes" className={labelClass}>
          Notes <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <textarea
          id="notes"
          rows={3}
          value={value.notes ?? ""}
          onChange={(e) => set("notes", e.target.value)}
          placeholder="Includes 2 revisions. Delivery in 7 days."
          className={`${inputClass} resize-none`}
        />
      </div>

      <div>
        <label htmlFor="businessName" className={labelClass}>
          Business name <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <input
          id="businessName"
          type="text"
          value={value.businessName ?? ""}
          onChange={(e) => set("businessName", e.target.value)}
          placeholder="Acme Studio"
          className={inputClass}
        />
      </div>
    </form>
  );
}

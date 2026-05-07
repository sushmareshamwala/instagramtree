"use client";

import { useMemo, useState } from "react";
import QuoteForm from "@/components/QuoteForm";
import QuotePreview from "@/components/QuotePreview";
import WhatsAppButton from "@/components/WhatsAppButton";
import { generateQuoteMessage, type QuoteInput } from "@/lib/generateQuote";

const initial: QuoteInput = {
  customerName: "",
  productName: "",
  price: "",
  notes: "",
  businessName: "",
};

export default function Home() {
  const [input, setInput] = useState<QuoteInput>(initial);

  const message = useMemo(() => generateQuoteMessage(input), [input]);

  const ready =
    input.customerName.trim() !== "" &&
    input.productName.trim() !== "" &&
    input.price.trim() !== "";

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4 py-8 sm:py-12 max-w-5xl">
        <header className="mb-8 text-center sm:text-left">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            WhatsApp Quote Generator
          </h1>
          <p className="mt-2 text-sm sm:text-base text-gray-600 dark:text-gray-400">
            Fill in the details, preview the message, and send it on WhatsApp.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <section className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5 sm:p-6">
            <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
              Quote details
            </h2>
            <QuoteForm value={input} onChange={setInput} />
          </section>

          <section className="flex flex-col gap-4">
            <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5 sm:p-6">
              <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                Live preview
              </h2>
              <QuotePreview message={message} />
            </div>

            <div className="flex justify-end">
              <WhatsAppButton message={message} disabled={!ready} />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

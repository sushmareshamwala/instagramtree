export type QuoteInput = {
  customerName: string;
  productName: string;
  price: string;
  notes?: string;
  businessName?: string;
};

export function generateQuoteMessage(input: QuoteInput): string {
  const { customerName, productName, price, notes, businessName } = input;

  const lines: string[] = [];

  if (businessName?.trim()) {
    lines.push(`*Quote from ${businessName.trim()}*`);
    lines.push("");
  }

  lines.push(`Hi ${customerName.trim() || "there"},`);
  lines.push("");
  lines.push("Here is your quote:");
  lines.push(`• Product: ${productName.trim()}`);
  lines.push(`• Price: $${price.trim()}`);

  if (notes?.trim()) {
    lines.push("");
    lines.push(`Notes: ${notes.trim()}`);
  }

  lines.push("");
  lines.push("Thank you!");

  return lines.join("\n");
}

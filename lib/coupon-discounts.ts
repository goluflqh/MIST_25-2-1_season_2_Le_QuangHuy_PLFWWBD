import { getServiceOrderPayableAmount } from "@/lib/financial-calculations";
import { parseMoneyText } from "@/lib/money";

export function calculateCouponDiscount(discount: string | null | undefined, quotedPrice: number | null | undefined) {
  const numericPrice = Number(quotedPrice ?? 0);
  const price = Number.isFinite(numericPrice) ? Math.max(numericPrice, 0) : 0;
  const raw = String(discount || "").trim();

  if (!raw || price <= 0) return 0;

  const percentMatch = raw.match(/([-−])?\s*(\d+(?:[.,]\d+)?)\s*%/);
  if (percentMatch) {
    if (percentMatch[1]) return 0;
    const percent = Number.parseFloat(percentMatch[2].replace(",", "."));
    if (!Number.isFinite(percent) || percent <= 0) return 0;
    return Math.min(Math.floor((price * percent) / 100), price);
  }

  const amountMatch = raw.match(/([-−])?\s*(\d+(?:[.,\s]\d{3})+|\d+(?:[.,]\d{1,2})?)(k(?![a-zA-Z]))?/i);
  if (!amountMatch || amountMatch[1]) return 0;

  const amount = parseMoneyText(`${amountMatch[2]}${amountMatch[3] || ""}`);
  if (!Number.isFinite(amount) || amount <= 0) return 0;

  return Math.min(amount, price);
}

export function getPayableAmount(quotedPrice: number | null | undefined, discountAmount: number | null | undefined) {
  return getServiceOrderPayableAmount({ discountAmount, quotedPrice });
}

export function getRemainingAmount(
  quotedPrice: number | null | undefined,
  discountAmount: number | null | undefined,
  paidAmount: number | null | undefined
) {
  const numericPaid = Number(paidAmount ?? 0);
  const paid = Number.isFinite(numericPaid) ? Math.max(numericPaid, 0) : 0;
  return Math.max(getPayableAmount(quotedPrice, discountAmount) - paid, 0);
}

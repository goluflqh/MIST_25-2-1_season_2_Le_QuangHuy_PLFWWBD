/**
 * Input sanitization utilities.
 * Prevents XSS and ensures data consistency.
 */

/** Strip HTML tags and trim whitespace idempotently (including encoded/nested tags) */
export function sanitizeText(input: string): string {
  let result = String(input ?? "");

  for (let pass = 0; pass < 5; pass += 1) {
    const next = result
      .replace(/&amp;/gi, "&")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/<[^<>]*>/g, "");

    if (next === result) break;
    result = next;
  }

  return result.trim();
}

/** Normalize Vietnamese phone number to 0xxx format */
export function normalizePhone(phone: string): string {
  let cleaned = phone.replace(/[\s\-\.\(\)]/g, "");
  if (cleaned.startsWith("+84")) cleaned = "0" + cleaned.slice(3);
  if (cleaned.startsWith("84") && cleaned.length === 11) cleaned = "0" + cleaned.slice(2);
  return cleaned;
}

/** Validate Vietnamese phone format */
export function isValidPhone(phone: string): boolean {
  const normalized = normalizePhone(phone);
  return /^0\d{9}$/.test(normalized);
}

/** Validate password strength */
export function isStrongPassword(password: string): boolean {
  return password.length >= 6;
}

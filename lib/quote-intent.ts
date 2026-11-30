export interface QuoteIntent {
  fromPath?: string;
  savedAt: number;
  service?: string;
  source: string;
}

export const QUOTE_INTENT_STORAGE_KEY = "mh_quote_intent";
export const QUOTE_INTENT_EVENT = "mh:quote-intent";
export const QUOTE_INTENT_TTL_MS = 10 * 60 * 1000;

export function parseQuoteHref(href: string): { service?: string; source?: string } {
  try {
    const parsed = new URL(href, "https://minhhongdanang.page");
    const service = parsed.searchParams.get("service")?.trim() || undefined;
    const source = parsed.searchParams.get("source")?.trim() || undefined;
    return { service, source };
  } catch {
    return {};
  }
}

export function normalizeQuoteIntent(
  input: Partial<QuoteIntent> | null | undefined,
  now = Date.now()
): QuoteIntent | null {
  if (!input || typeof input.source !== "string") return null;

  const source = input.source.trim();
  if (!source) return null;

  const savedAt = typeof input.savedAt === "number" && Number.isFinite(input.savedAt) ? input.savedAt : now;
  if (now - savedAt > QUOTE_INTENT_TTL_MS || savedAt - now > 60_000) return null;

  const service =
    typeof input.service === "string" && input.service.trim() ? input.service.trim() : undefined;
  const fromPath =
    typeof input.fromPath === "string" && input.fromPath.startsWith("/") ? input.fromPath : undefined;

  return { fromPath, savedAt, service, source };
}

export function saveQuoteIntent(
  intent: { fromPath?: string; service?: string; source: string },
  now = Date.now()
) {
  const normalized = normalizeQuoteIntent({ ...intent, savedAt: now }, now);
  if (!normalized || typeof window === "undefined") return;

  try {
    window.sessionStorage.setItem(QUOTE_INTENT_STORAGE_KEY, JSON.stringify(normalized));
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }

  window.dispatchEvent(new CustomEvent<QuoteIntent>(QUOTE_INTENT_EVENT, { detail: normalized }));
}

export function readQuoteIntent(now = Date.now()): QuoteIntent | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.sessionStorage.getItem(QUOTE_INTENT_STORAGE_KEY);
    if (!raw) return null;

    const parsed = normalizeQuoteIntent(JSON.parse(raw) as Partial<QuoteIntent>, now);
    if (!parsed) {
      window.sessionStorage.removeItem(QUOTE_INTENT_STORAGE_KEY);
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearQuoteIntent() {
  if (typeof window === "undefined") return;

  try {
    window.sessionStorage.removeItem(QUOTE_INTENT_STORAGE_KEY);
  } catch {
    // Ignore storage errors.
  }
}

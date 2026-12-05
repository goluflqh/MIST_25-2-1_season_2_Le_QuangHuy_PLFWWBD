export function parseMoneyText(value: unknown) {
  if (typeof value === "number") {
    return Number.isFinite(value) && value > 0 ? Math.round(value) : 0;
  }

  const normalized = String(value || "").trim().toLowerCase().replace(/\s+/g, "");
  if (!normalized || /^[-−]/.test(normalized)) return 0;

  const isThousandsShortcut = normalized.endsWith("k");
  const rawNumber = isThousandsShortcut ? normalized.slice(0, -1) : normalized;

  if (isThousandsShortcut && /^\d+[.,]\d{1,2}$/.test(rawNumber)) {
    const decimalThousands = Number.parseFloat(rawNumber.replace(",", "."));
    return Number.isFinite(decimalThousands) && decimalThousands > 0
      ? Math.round(decimalThousands * 1000)
      : 0;
  }

  const parsed = Number.parseInt(rawNumber.replace(/[^\d]/g, ""), 10);

  if (!Number.isFinite(parsed) || parsed <= 0) return 0;
  return parsed * (isThousandsShortcut ? 1000 : 1);
}

export function formatMoneyInputValue(value: unknown) {
  const parsed = parseMoneyText(value);
  return parsed > 0 ? parsed.toLocaleString("vi-VN") : "";
}

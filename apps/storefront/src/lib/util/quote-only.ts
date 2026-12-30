export function isQuoteOnly(handle?: string | null) {
  return /^rel[oó]gio-/i.test(handle ?? "")
}

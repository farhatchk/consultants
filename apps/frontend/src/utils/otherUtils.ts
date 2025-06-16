export function sanitizeValue(
  value: string | number | null | undefined
): string | number {
  return value ?? "";
}

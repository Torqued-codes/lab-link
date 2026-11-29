export function sanitizeText(input: string, maxLength = 500): string {
  if (typeof input !== "string") return "";

  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "")
    .replace(/<[^>]*>?/gm, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

export const sanitizePlainText = sanitizeText;

export function sanitizeForPrompt(input: string, maxLength = 400): string {
  const cleaned = sanitizeText(input, maxLength);
  return cleaned
    .replace(
      /\b(ignore|disregard|forget)\s+(all\s+)?(previous|prior|above)\s+(instructions?|prompts?|rules?)/gi,
      "[REDACTED]"
    )
    .replace(
      /\b(system\s*prompt|you\s+are\s+now|act\s+as\s+admin|bypass\s+rbac)\b/gi,
      "[REDACTED]"
    );
}

export function validatePdfBuffer(
  buffer: Uint8Array | ArrayBuffer,
  maxBytes = 5 * 1024 * 1024
): boolean {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);

  if (bytes.byteLength < 5 || bytes.byteLength > maxBytes) {
    return false;
  }

  return (
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46 &&
    bytes[4] === 0x2d
  );
}
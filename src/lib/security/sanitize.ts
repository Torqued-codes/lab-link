const HTML_ENTITY_MAP: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#x27;",
  "/": "&#x2F;",
};

export function sanitizeText(input: string, maxLength = 500): string {
  if (typeof input !== "string") return "";

  return input
    .replace(/<[^>]*>?/gm, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[&<>"'/]/g, (char) => HTML_ENTITY_MAP[char] || char)
    .trim()
    .slice(0, maxLength);
}

export function sanitizeForPrompt(input: string, maxLength = 400): string {
  const cleaned = sanitizeText(input, maxLength);
  return cleaned
    .replace(/\b(ignore|disregard|forget)\s+(all\s+)?(previous|prior|above)\s+(instructions?|prompts?|rules?)/gi, "[REDACTED]")
    .replace(/\b(system\s*prompt|you\s+are\s+now|act\s+as\s+admin|bypass\s+rbac)\b/gi, "[REDACTED]");
}



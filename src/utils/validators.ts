import type { Identifier } from "@/types/common.types";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const INVALID_IDENTIFIER = "Enter a valid email address or 10-digit mobile number.";

export function parseIdentifier(raw: string, countryCode = "+91"): Identifier | null {
  const value = raw.trim();
  if (EMAIL.test(value)) return { type: "email", email: value.toLowerCase() };
  const phone = value.replace(/\s/g, "");
  if (/^\d{10}$/.test(phone)) return { type: "phone", countryCode, phone };
  return null;
}

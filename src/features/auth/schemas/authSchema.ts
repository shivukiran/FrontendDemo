import { z } from "zod";
import { INVALID_IDENTIFIER, parseIdentifier } from "@/utils/validators";

const identifier = z.string().refine((v) => parseIdentifier(v) !== null, INVALID_IDENTIFIER);

export const loginSchema = z.object({
  identifier,
  password: z.string().min(1, "Enter your password."),
});

export const registerSchema = z
  .object({
    name: z.string().trim().min(1, "Enter your full name."),
    identifier,
    password: z.string().min(8, "Password must be at least 8 characters."),
    confirm: z.string(),
    agree: z.boolean(),
  })
  .refine((d) => d.password === d.confirm, { message: "Passwords do not match.", path: ["confirm"] })
  .refine((d) => d.agree, { message: "Please accept the Terms of Service to continue.", path: ["agree"] });

export const forgotPasswordSchema = z.object({ identifier });

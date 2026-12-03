import { z } from "zod";

import { idSchema, roleSchema } from "@/shared/api/common.schemas";

import type { LoginResponse, RegisterResponse } from "../types/auth.types";

const authUserSchema = z.object({
  id: idSchema,
  role: roleSchema,
  name: z.string(),
  surname: z.string(),
});

/**
 * Успішна відповідь містить більше полів (message, code, решта користувача),
 * але схема лишає тільки те, що потрібно клієнту.
 */
const authSuccessSchema = z.object({
  success: z.literal(true),
  token: z.string().min(1),
  user: authUserSchema,
});

const authFailureSchema = z.object({
  success: z.literal(false),
  message: z.string().optional(),
});

export const loginResponseSchema: z.ZodType<LoginResponse> = z.union([
  authSuccessSchema,
  authFailureSchema,
]);

export const registerResponseSchema: z.ZodType<RegisterResponse> = z.union([
  authSuccessSchema,
  authFailureSchema,
]);

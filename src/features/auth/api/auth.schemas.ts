import { z } from "zod";

import { idSchema, roleSchema } from "@/shared/api/common.schemas";

import type { AuthResponse } from "../types/auth.types";

const authUserSchema = z.object({
  id: idSchema,
  role: roleSchema,
  name: z.string(),
  surname: z.string(),
});

export const authResponseSchema: z.ZodType<AuthResponse> = z.object({
  token: z.string().min(1),
  refreshToken: z.string().min(1),
  user: authUserSchema,
});

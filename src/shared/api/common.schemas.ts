import { z } from "zod";

import type { Role } from "@/shared/types/roles";
import type { Id } from "@/shared/types/id.types";

export const idSchema: z.ZodType<Id> = z.string().min(1);

export const roleSchema: z.ZodType<Role> = z.enum([
  "ADMIN",
  "COACH",
  "SPORTSMAN",
]);

/** Місто або клуб у відповіді API (Place на бекенді). */
export const placeSchema = z.object({
  id: idSchema,
  name: z.string(),
});

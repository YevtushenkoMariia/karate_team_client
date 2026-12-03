import { z } from "zod";

import { idSchema, placeSchema } from "@/shared/api/common.schemas";
import { KarateLevel } from "@/shared/types/karate_level";
import { Gender } from "@/shared/types/gender.types";
import { SportsmanStatus } from "@/shared/types/sportsmanStatus.types";

import type { Profile } from "../types/profile.types";
import type { LocationDto } from "../types/locations.type";

const profileBaseSchema = z.object({
  id: idSchema,
  name: z.string(),
  surname: z.string(),
  email: z.string(),
  gender: z.enum(Gender).nullable(),
  phone_number: z.string().nullable(),
  birth_date: z.string().nullable(),
});

const memberProfileSchema = profileBaseSchema.extend({
  karate_level: z.enum(KarateLevel).nullable(),
  city: placeSchema.nullable(),
  club: placeSchema.nullable(),
});

/** MemberProfileDto з бекенда — discriminated union за role. */
export const profileSchema: z.ZodType<Profile> = z.discriminatedUnion("role", [
  profileBaseSchema.extend({ role: z.literal("ADMIN") }),
  memberProfileSchema.extend({
    role: z.literal("COACH"),
    position: z.string().nullable(),
    specialization: z.string().nullable(),
  }),
  memberProfileSchema.extend({
    role: z.literal("SPORTSMAN"),
    status: z.enum(SportsmanStatus).nullable(),
    coach: z
      .object({ id: idSchema, name: z.string(), surname: z.string() })
      .nullable(),
  }),
]);

/** Довідник міст або клубів. */
export const locationsSchema: z.ZodType<LocationDto[]> = z.array(placeSchema);

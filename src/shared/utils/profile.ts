import { AVATAR_COLORS, type AvatarColor } from "../constants/colors";
import { ROLE_LABELS, type Role } from "../domain";

import { logger } from "./logger";

const UNKNOWN_USER_LABEL = "Користувач";

export class UserInfoFormatter {
  /** Перші літери імені та прізвища для аватара. */
  public GetAvatarLetter(
    name?: string | null,
    surname?: string | null,
  ): string {
    return [name, surname]
      .map((part) => part?.trim().charAt(0) ?? "")
      .filter(Boolean)
      .join("")
      .toUpperCase();
  }

  /** Ім'я та прізвище одним рядком. */
  public GetDisplayName(name: string | undefined, surname: string | undefined) {
    if (name == null && surname == null) {
      logger.warn("Both name and surname are null or undefined");
      return UNKNOWN_USER_LABEL;
    }

    return [name, surname].filter(Boolean).join(" ");
  }

  public GetRoleLabel(role: Role | undefined) {
    if (role === undefined) {
      logger.warn("Role is undefined");
      return UNKNOWN_USER_LABEL;
    }

    return ROLE_LABELS[role] ?? UNKNOWN_USER_LABEL;
  }

  public getAvatarColor(name: string): AvatarColor {
    const hash = [...name].reduce((acc, char) => acc + char.charCodeAt(0), 0);

    return AVATAR_COLORS[hash % AVATAR_COLORS.length];
  }
}

export const userFormatter = new UserInfoFormatter();

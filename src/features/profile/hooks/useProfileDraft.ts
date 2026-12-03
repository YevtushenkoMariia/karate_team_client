import { useCallback, useState } from "react";

import type { ProfileDraft, ProfileLocation } from "../types/profile.types";

export type ProfileFieldValue = string | ProfileLocation | null;

/**
 * Стан форми профілю: чернетка, зміна окремого поля та скидання
 * до значень із сервера.
 */
export function useProfileDraft() {
  const [draft, setDraft] = useState<ProfileDraft>({});

  const setField = useCallback((field: string, value: ProfileFieldValue) => {
    setDraft((previous) => ({ ...previous, [field]: value }));
  }, []);

  const reset = useCallback((profile: ProfileDraft) => {
    setDraft(profile);
  }, []);

  return { draft, setField, reset };
}

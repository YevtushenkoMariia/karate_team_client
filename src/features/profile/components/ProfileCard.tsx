import clsx from "clsx";
import { Pencil } from "lucide-react";

import Avatar from "@/shared/components/Avatar";
import Button from "@/shared/components/Button";
import Card from "@/shared/components/Card";
import KarateLevelBadge from "@/shared/components/KarateLevelBadge";
import type { KarateLevel } from "@/shared/domain";
import { userFormatter } from "@/shared/utils/profile";

import type { ProfileDraft } from "../types/profile.types";
import type { ProfileFieldValue } from "../hooks/useProfileDraft";
import { EDIT_FIELD_CLASSNAME } from "../constants/fieldStyles";

import FieldRow from "./FieldRow";

type ProfileCardProps = {
  name: string | undefined;
  surname: string | undefined;
  role: ProfileDraft["role"];
  /** Ранг: показуємо знаком, коли він заповнений. */
  karateLevel: KarateLevel | null;
  isEditing: boolean;
  draft: ProfileDraft;
  onFieldChange: (field: string, value: ProfileFieldValue) => void;
  onStartEdit: () => void;
};

/** Картка користувача: аватар, ім'я, роль і перехід у режим редагування. */
export default function ProfileCard({
  name,
  surname,
  role,
  karateLevel,
  isEditing,
  draft,
  onFieldChange,
  onStartEdit,
}: ProfileCardProps) {
  const displayName = userFormatter.GetDisplayName(name, surname);
  const roleLabel = userFormatter.GetRoleLabel(role);

  return (
    <Card
      className={clsx(
        // Зелена рамка відрізняє картку самого користувача від списків полів.
        "flex flex-col border-(--light-green) px-4 py-6 sm:px-6 sm:py-8",
        "col-span-1 gap-4 md:col-span-2 md:flex-row md:items-center md:gap-8",
        "lg:col-span-1 lg:flex-col lg:items-stretch lg:gap-4",
      )}
    >
      <div className="flex flex-col items-center md:items-start">
        <Avatar
          name={name}
          surname={surname}
          size="xl"
          className="self-center ring-1 ring-(--light-green)/20"
        />
      </div>

      <div>
        {!isEditing ? (
          <>
            <div className="mb-4 text-center md:text-left">
              <h2 className="text-section-title text-(--black)">
                {displayName}
              </h2>
              <div className="mt-1 flex flex-wrap items-center justify-center gap-2 md:justify-start">
                <p className="text-small text-(--dark-grey)">{roleLabel}</p>
                <KarateLevelBadge level={karateLevel} />
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              icon={<Pencil className="h-4 w-4" />}
              className="w-full"
              onClick={onStartEdit}
            >
              Редагувати профіль
            </Button>
          </>
        ) : (
          <dl className="flex flex-col gap-3">
            <FieldRow label="Ім'я" fieldId="profile-name">
              <input
                id="profile-name"
                className={EDIT_FIELD_CLASSNAME}
                value={draft.name ?? ""}
                onChange={(event) => onFieldChange("name", event.target.value)}
                placeholder="Ім'я"
              />
            </FieldRow>

            <FieldRow label="Прізвище" fieldId="profile-surname">
              <input
                id="profile-surname"
                className={EDIT_FIELD_CLASSNAME}
                value={draft.surname ?? ""}
                onChange={(event) =>
                  onFieldChange("surname", event.target.value)
                }
                placeholder="Прізвище"
              />
            </FieldRow>
          </dl>
        )}
      </div>
    </Card>
  );
}

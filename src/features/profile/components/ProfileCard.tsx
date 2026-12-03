import clsx from "clsx";
import { Pencil, User } from "lucide-react";

import { userFormatter } from "@/shared/utils/profile";

import type { ProfileDraft } from "../types/profile.types";
import type { ProfileFieldValue } from "../hooks/useProfileDraft";

import FieldRow from "./FieldRow";

type ProfileCardProps = {
  name: string | undefined;
  surname: string | undefined;
  role: ProfileDraft["role"];
  isEditing: boolean;
  draft: ProfileDraft;
  onFieldChange: (field: string, value: ProfileFieldValue) => void;
  onStartEdit: () => void;
};

const inputClassName = clsx(
  "w-full bg-transparent text-small-bold",
  "text-(--black) outline-none placeholder:font-normal",
  "placeholder:text-[color:var(--dark-grey)]",
);

/** Картка користувача: аватар, ім'я, роль і перехід у режим редагування. */
export default function ProfileCard({
  name,
  surname,
  role,
  isEditing,
  draft,
  onFieldChange,
  onStartEdit,
}: ProfileCardProps) {
  const avatarLetter = userFormatter.GetAvatarLetter(name, surname);
  const displayName = userFormatter.GetDisplayName(name, surname);
  const roleLabel = userFormatter.GetRoleLabel(role);

  return (
    <div
      className={clsx(
        "flex flex-col rounded-[20px] border-4 border-(--light-green) bg-(--white) px-8 py-8 shadow-md",
        "col-span-1 gap-4 md:col-span-2 md:flex-row md:items-center md:gap-8",
        "lg:col-span-1 lg:flex-col lg:items-stretch lg:gap-4",
      )}
    >
      <div className="flex flex-col items-center md:items-start">
        <div
          className="flex h-28 w-28 items-center justify-center self-center rounded-full ring-1 ring-[color:var(--light-green)]/20"
          style={{
            backgroundColor: userFormatter.getAvatarColor(avatarLetter),
          }}
        >
          {avatarLetter ? (
            <span className="text-4xl font-bold text-(--white)">
              {avatarLetter}
            </span>
          ) : (
            <User
              className="h-16 w-16 text-(--light-green)"
              strokeWidth={1.5}
            />
          )}
        </div>
      </div>

      <div>
        {!isEditing ? (
          <>
            <div className="mb-4 text-center md:text-left">
              <h1 className="text-section-title text-(--black)">
                {displayName}
              </h1>
              <p className="text-small text-(--dark-grey)">{roleLabel}</p>
            </div>

            <button
              type="button"
              className={clsx(
                "inline-flex w-full items-center justify-center",
                "gap-2 self-center rounded-full border-2 border-(--grey) px-4 py-2",
                "text-button text-(--green) transition-colors hover:bg-(--avatar-bg)",
              )}
              onClick={onStartEdit}
            >
              <Pencil className="h-4 w-4" />
              Редагувати профіль
            </button>
          </>
        ) : (
          <dl className="flex flex-col divide-y divide-[color:var(--grey)] py-2">
            <FieldRow label="Ім'я" fieldId="profile-name">
              <input
                id="profile-name"
                className={inputClassName}
                value={draft.name ?? ""}
                onChange={(event) => onFieldChange("name", event.target.value)}
                placeholder="Ім'я"
              />
            </FieldRow>

            <FieldRow label="Прізвище" fieldId="profile-surname">
              <input
                id="profile-surname"
                className={inputClassName}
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
    </div>
  );
}

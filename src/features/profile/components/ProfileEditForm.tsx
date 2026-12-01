import type { Id } from "@/shared/types/id.types";
import type {
  Profile,
  ProfileCoachData,
  ProfileLocation,
  ProfileSportsmanData,
} from "../types/profile.types";
import type { LocationOption } from "../types/locations.type";
import { KarateLevel } from "@/shared/types/karate_level";
import { karateLevelConvertor } from "@/shared/utils/sportsmen";
import {
  STATUS_OPTIONS,
  FALLBACK_CLUBS,
  FALLBACK_CITIES,
} from "../constants/profile.constants";
import { userFormatter } from "@/shared/utils/profile";
import { normalizeOptions } from "../utils/locations";
import FieldRow from "./FieldRow";
import { useLocations } from "../hooks/useLocations";

type ProfileDraft = Partial<
  Omit<ProfileSportsmanData, "role"> & Omit<ProfileCoachData, "role">
> & {
  role?: Profile["role"];
};

type ProfileEditFormProps = {
  draft: ProfileDraft;
  role: Profile["role"] | undefined;
  onFieldChange: (
    field: string,
    value: string | ProfileLocation | null,
  ) => void;
};

const KARATE_LEVEL_OPTIONS = Object.values(KarateLevel);

const fieldControlClassName =
  " w-full bg-transparent text-small-bold text-(--black) outline-none placeholder:text-[color:var(--dark-grey)]";

/**
 * Довідник може не містити поточного значення профілю
 * (місто або клуб прибрали зі списку) — тоді додаємо його окремо,
 * щоб вибір не скидався під час редагування інших полів.
 */
function withCurrentOption(
  options: LocationOption[],
  current: ProfileLocation | null | undefined,
): LocationOption[] {
  if (!current || options.some((option) => option.id === current.id)) {
    return options;
  }

  return [...options, current];
}

export default function ProfileEditForm({
  draft,
  role,
  onFieldChange,
}: ProfileEditFormProps) {
  const { citiesQuery, clubsQuery } = useLocations();
  const cities = withCurrentOption(
    citiesQuery.data ? normalizeOptions(citiesQuery.data) : FALLBACK_CITIES,
    draft.city,
  );
  const clubs = withCurrentOption(
    clubsQuery.data ? normalizeOptions(clubsQuery.data) : FALLBACK_CLUBS,
    draft.club,
  );

  const handleLocationChange = (
    field: "city" | "club",
    id: Id,
    options: LocationOption[],
  ) => {
    onFieldChange(field, options.find((option) => option.id === id) ?? null);
  };

  const listClassName =
    "flex h-full flex-col divide-y divide-[color:var(--grey)] rounded-[20px] bg-(--white) px-8 py-6 shadow-md";

  const clubField = (
    <FieldRow label="Клуб">
      <select
        className={fieldControlClassName}
        value={draft.club?.id ?? ""}
        onChange={(event) =>
          handleLocationChange("club", event.target.value, clubs)
        }
      >
        <option value="">Оберіть клуб</option>
        {clubs.map((club) => (
          <option key={club.id} value={club.id}>
            {club.name}
          </option>
        ))}
      </select>
    </FieldRow>
  );

  const karateLevelField = (
    <FieldRow label="Рівень">
      <select
        className={fieldControlClassName}
        value={draft.karate_level ?? ""}
        onChange={(event) => onFieldChange("karate_level", event.target.value)}
      >
        <option value="">Оберіть рівень</option>
        {KARATE_LEVEL_OPTIONS.map((level) => (
          <option key={level} value={level}>
            {karateLevelConvertor(level)}
          </option>
        ))}
      </select>
    </FieldRow>
  );

  return (
    <>
      {(citiesQuery.isLoading || clubsQuery.isLoading) && (
        <p className="col-span-full text-small text-(--dark-grey)">
          Завантаження міст і клубів...
        </p>
      )}
      {citiesQuery.isError && (
        <div className="col-span-full text-small text-(--red)">
          Не вдалося завантажити список міст
          <button
            type="button"
            className="ml-2 underline"
            onClick={() => void citiesQuery.refetch()}
          >
            Спробувати ще раз
          </button>
        </div>
      )}
      {clubsQuery.isError && (
        <div className="col-span-full text-small text-(--red)">
          Не вдалося завантажити список клубів
          <button
            type="button"
            className="ml-2 underline"
            onClick={() => void clubsQuery.refetch()}
          >
            Спробувати ще раз
          </button>
        </div>
      )}
      <dl className={listClassName}>
        <FieldRow label="Електронна пошта">
          <input
            className={fieldControlClassName}
            type="email"
            value={draft.email ?? ""}
            onChange={(event) => onFieldChange("email", event.target.value)}
            placeholder="Електронна пошта"
          />
        </FieldRow>

        <FieldRow label="Номер телефону">
          <input
            className={fieldControlClassName}
            type="tel"
            value={draft.phone_number ?? ""}
            onChange={(event) =>
              onFieldChange("phone_number", event.target.value)
            }
            placeholder="Номер телефону"
          />
        </FieldRow>
        <FieldRow label="Дата народження">
          <input
            className={fieldControlClassName}
            type="date"
            value={draft.birth_date ?? ""}
            onChange={(event) =>
              onFieldChange("birth_date", event.target.value)
            }
          />
        </FieldRow>
        <FieldRow label="Місто">
          <select
            className={fieldControlClassName}
            value={draft.city?.id ?? ""}
            onChange={(event) =>
              handleLocationChange("city", event.target.value, cities)
            }
          >
            <option value="">Оберіть місто</option>
            {cities.map((city) => (
              <option key={city.id} value={city.id}>
                {city.name}
              </option>
            ))}
          </select>
        </FieldRow>
      </dl>

      {role === "SPORTSMAN" ? (
        <dl className={listClassName}>
          {karateLevelField}
          {clubField}
          <FieldRow label="Статус">
            <select
              className={fieldControlClassName}
              value={draft.status ?? ""}
              onChange={(event) => onFieldChange("status", event.target.value)}
            >
              <option value="">Оберіть статус</option>
              {STATUS_OPTIONS.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </FieldRow>
          <FieldRow label="Тренер">
            <input
              className={fieldControlClassName}
              value={
                draft.coach
                  ? userFormatter.GetDisplayName(
                      draft.coach.name,
                      draft.coach.surname,
                    )
                  : ""
              }
              placeholder="Тренер"
              disabled
            />
          </FieldRow>
        </dl>
      ) : role === "COACH" ? (
        <dl className={listClassName}>
          {karateLevelField}
          {clubField}

          <FieldRow label="Посада">
            <input
              className={fieldControlClassName}
              value={draft.position ?? ""}
              onChange={(event) =>
                onFieldChange("position", event.target.value)
              }
              placeholder="Посада"
            />
          </FieldRow>

          <FieldRow label="Спеціалізація">
            <input
              className={fieldControlClassName}
              value={draft.specialization ?? ""}
              onChange={(event) =>
                onFieldChange("specialization", event.target.value)
              }
              placeholder="Спеціалізація"
            />
          </FieldRow>
        </dl>
      ) : null}
    </>
  );
}

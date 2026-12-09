import { CalendarClock, ChevronRight, UserPlus, Users } from "lucide-react";
import { Link } from "react-router-dom";

import { useAuth } from "@/features/auth";
import { useGroups } from "@/features/groups";
import Card from "@/shared/components/Card";
import EmptyState from "@/shared/components/EmptyState";
import ErrorState from "@/shared/components/ErrorState";
import Skeleton, { SkeletonScreen } from "@/shared/components/Skeleton";
import { getButtonClassName } from "@/shared/components/buttonStyles";
import { MESSAGES } from "@/shared/constants/messages";
import { formatMembersCount } from "@/shared/utils/dataFormatter";
import { getErrorMessage } from "@/shared/utils/errorMessage";
import { userFormatter } from "@/shared/utils/profile";

import { formatToday } from "../utils/week";

import WeekStrip from "./WeekStrip";

/**
 * Головна відповідає на питання «що в мене зараз». Розкладу тренувань у
 * даних ще немає, тому екран будується з того, що є: дата й тиждень
 * рахуються на клієнті, групи приходять запитом, а блок тренування
 * прямо каже, чого бракує, замість пісочного годинника на весь екран.
 */
export default function MainContent() {
  const { user } = useAuth();
  const { groups, isLoading, error, refetch } = useGroups();
  const today = new Date();
  const isCoach = user?.role !== "SPORTSMAN";

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-3">
        <h2 className="text-body-bold">{formatToday(today)}</h2>
        <WeekStrip today={today} />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-section-title">Наступне тренування</h2>
        <Card>
          <EmptyState
            icon={CalendarClock}
            message="Тренувань у розкладі ще немає"
            hint={
              isCoach
                ? "Складіть план тренувань — і найближче з'явиться тут"
                : "Коли тренер складе план, найближче тренування буде тут"
            }
          />
        </Card>
      </section>

      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-section-title">Мої групи</h2>
          <Link
            to="/groups"
            className="inline-flex min-h-11 items-center gap-1 text-small-bold
              text-(--dark-grey) transition-colors hover:text-(--black)"
          >
            Усі групи
            <ChevronRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        {isLoading ? (
          <SkeletonScreen
            label="Завантаження груп"
            className="flex flex-col gap-2"
          >
            <Skeleton className="h-16 w-full rounded-[20px]" />
            <Skeleton className="h-16 w-full rounded-[20px]" />
          </SkeletonScreen>
        ) : error ? (
          <ErrorState
            compact
            message={getErrorMessage(error, MESSAGES.errors.groupsLoad)}
            onRetry={() => void refetch()}
          />
        ) : groups.length === 0 ? (
          <Card>
            <EmptyState
              icon={Users}
              message={MESSAGES.empty.groups}
              hint={
                isCoach
                  ? MESSAGES.empty.groupsHintCoach
                  : MESSAGES.empty.groupsHintSportsman
              }
            >
              <Link to="/groups" className={getButtonClassName({ size: "sm" })}>
                <UserPlus aria-hidden="true" className="h-4 w-4" />
                {MESSAGES.empty.join}
              </Link>
            </EmptyState>
          </Card>
        ) : (
          <ul className="flex flex-col gap-2">
            {groups.slice(0, 3).map((group) => (
              <li key={group.id}>
                <Link
                  to={`/groups/${group.id}`}
                  className="flex items-center justify-between gap-3 rounded-xl px-3 py-3
                    transition-colors hover:bg-(--hover-nav-bg)"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-body-bold">
                      {group.name}
                    </span>
                    <span className="block truncate text-small text-(--dark-grey)">
                      {formatMembersCount(group.membersCount ?? 0)}
                      {group.author
                        ? `, тренер ${userFormatter.GetDisplayName(
                            group.author.name,
                            group.author.surname,
                          )}`
                        : ""}
                    </span>
                  </span>
                  <ChevronRight
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-(--dark-grey)"
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

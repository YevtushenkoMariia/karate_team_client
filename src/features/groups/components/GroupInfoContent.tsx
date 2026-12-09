import { useState } from "react";
import type { KeyboardEvent } from "react";
import { useParams } from "react-router-dom";
import clsx from "clsx";

import Card from "@/shared/components/Card";
import ErrorState from "@/shared/components/ErrorState";
import PageShell from "@/shared/components/PageShell";
import { MESSAGES } from "@/shared/constants/messages";
import { getErrorMessage } from "@/shared/utils/errorMessage";
import Skeleton, { SkeletonScreen } from "@/shared/components/Skeleton";

import TABS, { type GroupTab } from "../constants/groupsTabs.constants";
import { useGroup } from "../hooks/useGroups";

import GroupInfoTab from "./groupTabs/GroupInfoTab";
import GroupMembersTab from "./groupTabs/GroupMembersTab";
import GroupPlansTab from "./groupTabs/GroupPlansTab";

export default function GroupInfoContent() {
  const { groupId } = useParams();

  const groupQuery = useGroup(groupId);
  const group = groupQuery.data ?? null;
  const [activeTab, setActiveTab] = useState<GroupTab>("info");
  const errorMessage = groupQuery.error
    ? getErrorMessage(groupQuery.error, MESSAGES.errors.groupLoad)
    : MESSAGES.errors.groupNotFound;

  const pageTitle = group?.name ?? "Група";

  /**
   * Клавіатура в tablist: стрілки переходять між вкладками по колу,
   * Home і End — на першу й останню. Фокус іде за активною вкладкою.
   */
  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const step =
      event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;

    let nextIndex: number | null = null;

    if (step !== 0) {
      const current = TABS.findIndex((tab) => tab.id === activeTab);
      nextIndex = (current + step + TABS.length) % TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = TABS.length - 1;
    }

    if (nextIndex === null) return;

    event.preventDefault();
    setActiveTab(TABS[nextIndex].id);
    document.getElementById(`group-tab-${TABS[nextIndex].id}`)?.focus();
  };

  return (
    <PageShell
      title={pageTitle}
      backTo="/groups"
      backLabel="До груп"
      isTitleLoading={groupQuery.isLoading}
    >
      <div className="pb-8">
        {groupQuery.isLoading ? (
          <GroupInfoSkeleton />
        ) : !group ? (
          <Card>
            <ErrorState
              message={errorMessage}
              onRetry={
                groupQuery.isError ? () => void groupQuery.refetch() : undefined
              }
            />
          </Card>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="-mx-1 overflow-x-auto">
              <div
                role="tablist"
                aria-label="Розділи групи"
                className="inline-flex w-full"
              >
                {TABS.map((tab) => {
                  const isActive = activeTab === tab.id;

                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      id={`group-tab-${tab.id}`}
                      aria-selected={isActive}
                      aria-controls={`group-panel-${tab.id}`}
                      /* У tablist по вкладках ходять стрілками, тому
                         Tab веде одразу до вмісту активної вкладки. */
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveTab(tab.id)}
                      onKeyDown={handleTabKeyDown}
                      className={clsx(
                        "min-h-11 border-b-3 bg-(--white) px-4 whitespace-nowrap transition-colors sm:px-6",
                        isActive
                          ? "border-(--red) text-small-bold text-(--red) hover:border-(--middle-red) hover:bg-(--light-grey) hover:text-(--middle-red)"
                          : "border-(--white) text-small text-(--dark-grey) hover:bg-(--light-grey) hover:text-(--medium-black)",
                      )}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              role="tabpanel"
              id={`group-panel-${activeTab}`}
              aria-labelledby={`group-tab-${activeTab}`}
            >
              {activeTab === "info" && <GroupInfoTab group={group} />}

              {activeTab === "plans" && <GroupPlansTab />}

              {activeTab === "members" && (
                <GroupMembersTab
                  groupId={group.id}
                  onShowCode={() => setActiveTab("info")}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </PageShell>
  );
}

function GroupInfoSkeleton() {
  return (
    <SkeletonScreen
      label="Завантаження інформації про групу"
      className="flex flex-col gap-4"
    >
      <Skeleton className="h-11 w-full max-w-[320px] rounded-full" />
      <Card className="flex items-center gap-4 p-5 sm:p-6">
        <Skeleton className="h-20 w-20 shrink-0 rounded-full" />
        <div className="flex flex-col gap-3">
          <Skeleton className="h-4 w-40 rounded-full" />
          <Skeleton className="h-4 w-28 rounded-full" />
        </div>
      </Card>
    </SkeletonScreen>
  );
}

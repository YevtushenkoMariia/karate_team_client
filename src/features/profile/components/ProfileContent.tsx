import { Check, Undo2 } from "lucide-react";
import { useState } from "react";

import { useAuth } from "@/features/auth";
import { getErrorMessage } from "@/shared/utils/errorMessage";
import { useToast } from "@/shared/hooks/useToast";

import {
  getGeneralInfoItems,
  getRoleSpecificItems,
} from "../utils/profileInfoItems";
import { toProfileFormValues } from "../utils/profile.mapper";
import { useProfile, useSaveProfile } from "../hooks/useProfile";
import { useProfileDraft } from "../hooks/useProfileDraft";

import ProfileSkeleton from "./ProfileSkeleton";
import ProfileInfoList from "./ProfileInfoList";
import ProfileEditForm from "./ProfileEditForm";
import ProfileCard from "./ProfileCard";

export default function ProfileContent() {
  const { user } = useAuth();
  const profileQuery = useProfile();
  const saveProfileMutation = useSaveProfile();
  const [isEditing, setIsEditing] = useState(false);
  const { draft, setField, reset } = useProfileDraft();
  const { showError } = useToast();

  const userData = profileQuery.data
    ? toProfileFormValues(profileQuery.data)
    : null;

  if (!user?.id || !user.role) {
    return (
      <p className="p-8 text-center text-body text-(--dark-grey)">
        Не вдалося визначити користувача
      </p>
    );
  }

  if (profileQuery.isLoading) {
    return <ProfileSkeleton />;
  }

  if (profileQuery.isError) {
    return (
      <div className="flex flex-col items-center gap-3 p-8 text-center">
        <p className="text-body text-(--red)">
          {getErrorMessage(
            profileQuery.error,
            "Не вдалося завантажити профіль",
          )}
        </p>
        <button
          type="button"
          className="text-button text-(--green) underline"
          onClick={() => void profileQuery.refetch()}
        >
          Спробувати ще раз
        </button>
      </div>
    );
  }

  const handleCancel = () => {
    reset(userData ?? {});
    setIsEditing(false);
  };

  const handleSave = async () => {
    if (!userData) return;

    try {
      const updatedProfile = await saveProfileMutation.mutateAsync(draft);

      reset(toProfileFormValues(updatedProfile));
      setIsEditing(false);
    } catch (error) {
      showError(
        getErrorMessage(error, "Не вдалося зберегти профіль. Спробуйте ще раз"),
      );
    }
  };

  return (
    <div className="w-full overflow-hidden">
      <div className="grid grid-cols-1 gap-3 px-4 py-4 md:grid-cols-2 md:gap-4 lg:grid-cols-3 lg:gap-6">
        <ProfileCard
          name={userData?.name}
          surname={userData?.surname}
          role={userData?.role}
          isEditing={isEditing}
          draft={draft}
          onFieldChange={setField}
          onStartEdit={() => {
            reset(userData ?? {});
            setIsEditing(true);
          }}
        />

        {isEditing ? (
          <ProfileEditForm
            draft={draft}
            role={userData?.role}
            onFieldChange={setField}
          />
        ) : (
          <>
            <ProfileInfoList items={getGeneralInfoItems(userData)} />
            <ProfileInfoList items={getRoleSpecificItems(userData)} />
          </>
        )}
      </div>

      {isEditing && (
        <div className="flex justify-end gap-3 px-4 pb-4">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-(--pink) px-5 py-2 text-button text-white transition-opacity hover:opacity-90"
            onClick={handleCancel}
          >
            <Undo2 className="h-4 w-4" />
            Скасувати
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-(--light-green) px-5 py-2 text-button text-white transition-opacity hover:opacity-90"
            onClick={() => {
              void handleSave();
            }}
            disabled={saveProfileMutation.isPending}
          >
            <Check className="h-4 w-4" />
            {saveProfileMutation.isPending ? "Збереження..." : "Зберегти"}
          </button>
        </div>
      )}
    </div>
  );
}

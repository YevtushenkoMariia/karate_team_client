import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Hash, X } from "lucide-react";
import axios from "axios";

import FormField from "@/shared/components/FormField";
import { useAuth } from "@/features/auth";
import { removeTrailingPeriod } from "@/shared/utils/errorMessage";

import { useJoinGroup } from "../hooks/useGroups";

type JoinGroupModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function JoinGroupModal({
  open,
  onClose,
}: JoinGroupModalProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const { user } = useAuth();
  const joinGroupMutation = useJoinGroup();

  const closeModal = useCallback(() => {
    setCode("");
    setError("");
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, closeModal]);

  if (!open) {
    return null;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedCode = code.trim();
    if (!trimmedCode) {
      setError("Введіть код групи");
      return;
    }

    setError("");

    if (!user?.id) {
      setError("Не вдалося визначити користувача");
      return;
    }

    try {
      await joinGroupMutation.mutateAsync({
        userId: user.id,
        groupCode: trimmedCode,
      });

      closeModal();
    } catch (joinError) {
      if (axios.isAxiosError(joinError)) {
        const message =
          joinError.response?.data?.message ??
          "Не вдалося приєднатися. Перевірте код групи";
        setError(
          typeof message === "string"
            ? removeTrailingPeriod(message)
            : "Не вдалося приєднатися",
        );
      } else {
        setError("Не вдалося приєднатися. Спробуйте ще раз");
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <button
        type="button"
        aria-label="Закрити"
        className="absolute inset-0 bg-(--black)/40"
        onClick={closeModal}
      />

      <div className="relative z-10 w-full max-w-md rounded-[24px] bg-(--white) p-6 shadow-xl">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2
              className="text-modal-title text-(--black)"
            >
              Приєднатися до групи
            </h2>
            <p className="text-small text-(--dark-grey)">
              Введіть код групи, щоб стати її учасником
            </p>
          </div>

          <button
            type="button"
            aria-label="Закрити"
            onClick={closeModal}
            className="rounded-lg p-2 text-(--dark-grey) transition-colors hover:bg-(--hover-nav-bg) hover:text-(--black)"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          className="space-y-4"
          onSubmit={(event) => void handleSubmit(event)}
        >
          <FormField
            id="group-code"
            placeholder="Код групи"
            value={code}
            onChange={(event) => {
              setCode(event.target.value);
              if (error) setError("");
            }}
            icon={<Hash className="h-5 w-5" />}
            autoFocus
          />

          {error && <p className="text-sm font-medium text-(--red)">{error}</p>}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={closeModal}
              className="rounded-full px-5 py-2.5 text-button text-(--dark-grey) transition-colors hover:bg-(--hover-nav-bg) hover:text-(--black)"
            >
              Скасувати
            </button>
            <button
              type="submit"
              disabled={joinGroupMutation.isPending}
              className="rounded-full bg-(--red) px-5 py-2.5 text-button text-white transition hover:bg-(--middle-red) disabled:opacity-60"
            >
              {joinGroupMutation.isPending ? "Приєднання..." : "Приєднатися"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

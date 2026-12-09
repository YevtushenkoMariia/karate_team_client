import axios from "axios";
import { Hash, X } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";

import { useAuth } from "@/features/auth";
import FormField from "@/shared/components/FormField";
import Spinner from "@/shared/components/Spinner";
import { removeTrailingPeriod } from "@/shared/utils/errorMessage";

import { useJoinGroup } from "../hooks/useGroups";

type JoinGroupModalProps = {
  open: boolean;
  onClose: () => void;
};

const TITLE_ID = "join-group-title";
const DESCRIPTION_ID = "join-group-description";

export default function JoinGroupModal({ open, onClose }: JoinGroupModalProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const { user } = useAuth();
  const joinGroupMutation = useJoinGroup();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const closeModal = useCallback(() => {
    setCode("");
    setError("");
    onClose();
  }, [onClose]);

  // Нативний <dialog> дає і фокус-пастку, і закриття на Escape,
  // і доступну роль dialog з aria-modal — без власного коду.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (open && !dialog.open) {
      dialog.showModal();
    }

    if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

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
      await joinGroupMutation.mutateAsync({ groupCode: trimmedCode });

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
    <dialog
      ref={dialogRef}
      aria-labelledby={TITLE_ID}
      aria-describedby={DESCRIPTION_ID}
      onCancel={(event) => {
        event.preventDefault();
        closeModal();
      }}
      onClick={(event) => {
        // Клік по підложці (сам <dialog> поза вмістом) закриває вікно.
        if (event.target === dialogRef.current) {
          closeModal();
        }
      }}
      className="m-auto w-full max-w-md rounded-[24px] bg-(--white) p-6 shadow-xl backdrop:bg-(--black)/40"
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h2 id={TITLE_ID} className="text-modal-title text-(--black)">
            Приєднатися до групи
          </h2>
          <p id={DESCRIPTION_ID} className="text-small text-(--dark-grey)">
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

        {error && <p className="text-small-bold text-(--red)">{error}</p>}

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={closeModal}
            disabled={joinGroupMutation.isPending}
            className="rounded-full px-5 py-2.5 text-button text-(--dark-grey) transition-colors hover:bg-(--hover-nav-bg) hover:text-(--black)"
          >
            Скасувати
          </button>
          <button
            type="submit"
            disabled={joinGroupMutation.isPending}
            aria-busy={joinGroupMutation.isPending || undefined}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-(--red) px-5 py-2.5 text-button text-(--white) transition hover:bg-(--middle-red) disabled:opacity-60"
          >
            {joinGroupMutation.isPending && <Spinner />}
            {joinGroupMutation.isPending ? "Приєднання…" : "Приєднатися"}
          </button>
        </div>
      </form>
    </dialog>
  );
}

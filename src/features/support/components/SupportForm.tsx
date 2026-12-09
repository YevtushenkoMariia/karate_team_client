import { Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useLocation } from "react-router-dom";

import { useAuth } from "@/features/auth";
import Button from "@/shared/components/Button";
import Card from "@/shared/components/Card";
import FormField from "@/shared/components/FormField";
import TextareaField from "@/shared/components/TextareaField";
import { SUPPORT_EMAIL } from "@/shared/constants/support";
import { useToast } from "@/shared/hooks/useToast";
import {
  buildSupportMailto,
  buildSupportMessage,
  collectDiagnostics,
  SUPPORT_CATEGORY_LABELS,
  type SupportCategory,
} from "@/shared/utils/support";

const CATEGORIES = Object.keys(SUPPORT_CATEGORY_LABELS) as SupportCategory[];

const MIN_DESCRIPTION_LENGTH = 10;

type SupportFormProps = {
  /** Текст помилки, якщо форму відкрили з екрана з помилкою. */
  errorMessage?: string;
};

/**
 * Форма звернення в підтримку. Лист не йде через наш сервер: форма
 * складає його й відкриває поштовий клієнт користувача. Тому звернення
 * працює навіть тоді, коли саме API недоступне — а це головний випадок,
 * у якому людина пише в підтримку.
 *
 * Технічні дані (сторінка, роль, браузер, час) додаються завжди:
 * без них помилку шукати значно довше, а користувач їх не мусить
 * збирати вручну.
 */
export default function SupportForm({ errorMessage }: SupportFormProps) {
  const [category, setCategory] = useState<SupportCategory>("ERROR");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [steps, setSteps] = useState("");
  const [descriptionError, setDescriptionError] = useState<string>();

  const { pathname } = useLocation();
  const { user } = useAuth();
  const { showError } = useToast();

  const isError = category === "ERROR";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (description.trim().length < MIN_DESCRIPTION_LENGTH) {
      setDescriptionError(
        `Опишіть проблему хоча б у ${MIN_DESCRIPTION_LENGTH} символах — так її вдасться відтворити`,
      );

      return;
    }

    setDescriptionError(undefined);

    if (!SUPPORT_EMAIL) {
      showError("Адресу підтримки не налаштовано. Повідомте адміністратора");

      return;
    }

    const message = buildSupportMessage(
      {
        category,
        subject,
        description,
        steps: isError ? steps : undefined,
        errorMessage,
      },
      collectDiagnostics({
        page: pathname,
        role: user?.role,
        userId: user?.id,
      }),
    );

    window.location.href = buildSupportMailto(SUPPORT_EMAIL, message);
  };

  return (
    <Card className="p-4">
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setCategory(value)}
              aria-pressed={category === value}
              className={`min-h-11 rounded-full px-4 py-2 text-small-bold transition ${
                category === value
                  ? "bg-(--red) text-(--white)"
                  : "bg-(--grey)/40 text-(--dark-grey) hover:text-(--red)"
              }`}
            >
              {SUPPORT_CATEGORY_LABELS[value]}
            </button>
          ))}
        </div>

        <FormField
          id="supportSubject"
          label="Тема"
          placeholder="Коротко: що сталося"
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          maxLength={120}
        />

        <TextareaField
          id="supportDescription"
          label="Опис"
          placeholder="Що ви робили і що пішло не так"
          value={description}
          onChange={(event) => {
            setDescription(event.target.value);
            setDescriptionError(undefined);
          }}
          error={descriptionError}
          rows={5}
        />

        {isError && (
          <TextareaField
            id="supportSteps"
            label="Як відтворити"
            hint="Необов'язково, але дуже допомагає: 1) відкрив(ла)… 2) натиснув(ла)…"
            placeholder="1) …&#10;2) …"
            value={steps}
            onChange={(event) => setSteps(event.target.value)}
            rows={3}
          />
        )}

        <Button type="submit" icon={<Mail className="h-4 w-4" />}>
          Написати в підтримку
        </Button>
      </form>
    </Card>
  );
}

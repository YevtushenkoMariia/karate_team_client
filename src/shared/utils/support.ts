import {
  SUPPORT_MAILTO_MAX_BODY,
  SUPPORT_SUBJECT_PREFIX,
} from "../constants/support";

export type SupportCategory = "ERROR" | "QUESTION" | "SUGGESTION";

export const SUPPORT_CATEGORY_LABELS: Record<SupportCategory, string> = {
  ERROR: "Помилка в застосунку",
  QUESTION: "Питання",
  SUGGESTION: "Пропозиція",
};

/** Технічний контекст звернення: те, що користувач не мусить писати сам. */
export type SupportDiagnostics = {
  occurredAt: string;
  page: string;
  role?: string;
  userId?: string;
  browser: string;
  viewport: string;
  apiUrl: string;
};

export type SupportDraft = {
  category: SupportCategory;
  subject: string;
  description: string;
  /** Кроки відтворення — має сенс лише для звіту про помилку. */
  steps?: string;
  /** Текст помилки, якщо лист складається з екрана з помилкою. */
  errorMessage?: string;
};

type DiagnosticsInput = {
  page?: string;
  role?: string;
  userId?: string;
};

/** Збирає технічні дані з браузера. Нічого нікуди не надсилає. */
export function collectDiagnostics({
  page,
  role,
  userId,
}: DiagnosticsInput = {}): SupportDiagnostics {
  const hasWindow = typeof window !== "undefined";

  return {
    occurredAt: new Date().toISOString(),
    page: page ?? (hasWindow ? window.location.pathname : "—"),
    role,
    userId,
    browser: hasWindow ? window.navigator.userAgent : "—",
    viewport: hasWindow ? `${window.innerWidth}×${window.innerHeight}` : "—",
    apiUrl: String(import.meta.env.VITE_API_URL ?? "—"),
  };
}

const DIAGNOSTIC_LABELS: Record<keyof SupportDiagnostics, string> = {
  occurredAt: "Час",
  page: "Сторінка",
  role: "Роль",
  userId: "ID користувача",
  browser: "Браузер",
  viewport: "Розмір вікна",
  apiUrl: "Адреса API",
};

/** Технічні дані у вигляді списку «Поле: значення». */
export function formatDiagnostics(diagnostics: SupportDiagnostics): string {
  return (Object.keys(DIAGNOSTIC_LABELS) as (keyof SupportDiagnostics)[])
    .map((key) => [DIAGNOSTIC_LABELS[key], diagnostics[key]] as const)
    .filter(([, value]) => Boolean(value))
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");
}

export type SupportMessage = {
  subject: string;
  body: string;
};

/**
 * Складає лист у підтримку. Структура фіксована, щоб звернення
 * читалися однаково, а технічні дані не доводилося випитувати.
 */
export function buildSupportMessage(
  draft: SupportDraft,
  diagnostics?: SupportDiagnostics,
): SupportMessage {
  const subjectText =
    draft.subject.trim() || SUPPORT_CATEGORY_LABELS[draft.category];

  const sections: string[] = [
    `Тип звернення: ${SUPPORT_CATEGORY_LABELS[draft.category]}`,
    `Опис:\n${draft.description.trim()}`,
  ];

  if (draft.steps?.trim()) {
    sections.push(`Як відтворити:\n${draft.steps.trim()}`);
  }

  if (draft.errorMessage?.trim()) {
    sections.push(`Повідомлення про помилку:\n${draft.errorMessage.trim()}`);
  }

  if (diagnostics) {
    sections.push(`Технічні дані:\n${formatDiagnostics(diagnostics)}`);
  }

  return {
    subject: `[${SUPPORT_SUBJECT_PREFIX}] ${subjectText}`,
    body: sections.join("\n\n"),
  };
}

/**
 * Посилання, яке відкриває поштовий клієнт із заповненим листом.
 * Тіло обрізається: надто довгий mailto частина клієнтів ігнорує.
 */
export function buildSupportMailto(
  email: string,
  { subject, body }: SupportMessage,
): string {
  const safeBody =
    body.length > SUPPORT_MAILTO_MAX_BODY
      ? `${body.slice(0, SUPPORT_MAILTO_MAX_BODY)}\n\n[…лист обрізано, повний текст надішліть вручну]`
      : body;

  const params = new URLSearchParams({ subject, body: safeBody });

  // URLSearchParams кодує пробіл як "+", а поштові клієнти чекають "%20".
  return `mailto:${email}?${params.toString().replace(/\+/g, "%20")}`;
}

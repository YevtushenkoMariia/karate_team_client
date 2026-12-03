import axios from "axios";

import { getRateLimitMessage } from "@/shared/utils/errorMessage";

export type AuthField =
  | "email"
  | "name"
  | "surname"
  | "password"
  | "confirmPassword";

export type AuthFieldErrors = Partial<Record<AuthField, string>>;

export class AuthValidationError extends Error {
  public readonly field: AuthField;

  constructor(
    field: AuthField,
    message: string,
  ) {
    super(message);
    this.name = "AuthValidationError";
    this.field = field;
  }
}

const FIELD_FALLBACKS: Record<AuthField, string> = {
  email: "Перевірте електронну пошту",
  name: "Перевірте ім’я",
  surname: "Перевірте прізвище",
  password: "Перевірте пароль",
  confirmPassword: "Паролі не збігаються",
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function getLocalizedAuthMessage(
  message: string | undefined,
  fallback: string,
  field?: AuthField,
): string {
  if (!message) {
    return field ? FIELD_FALLBACKS[field] : fallback;
  }

  const rateLimitMessage = getRateLimitMessage(message);
  if (rateLimitMessage) {
    return rateLimitMessage;
  }

  if (/[\u0400-\u04FF]/.test(message)) {
    return message.replace(/\.\s*$/, "");
  }

  const normalizedMessage = message.toLowerCase();

  if (/invalid email or password|incorrect email or password|wrong email or password/.test(normalizedMessage)) {
    return "Неправильна електронна пошта або пароль";
  }

  if (/confirm|repeat|match/.test(normalizedMessage)) {
    return "Паролі не збігаються";
  }

  if (/password/.test(normalizedMessage)) {
    if (/length|character|char/.test(normalizedMessage)) {
      const minimumLength = message.match(/\d+/)?.[0];
      return minimumLength
        ? `Пароль має містити щонайменше ${minimumLength} символів`
        : "Перевірте довжину пароля";
    }

    if (/too short|shorter than/.test(normalizedMessage)) {
      return "Пароль закороткий";
    }

    if (/invalid|incorrect|wrong|not valid/.test(normalizedMessage)) {
      return "Неправильний пароль";
    }

    return field ? FIELD_FALLBACKS[field] : "Перевірте пароль";
  }

  if (/email.*(already|exist|taken)|account.*(already|exist)/.test(normalizedMessage)) {
    return "Акаунт із такою електронною поштою вже існує";
  }

  if (/email/.test(normalizedMessage) && /invalid|incorrect|not valid/.test(normalizedMessage)) {
    return "Неправильно вказана електронна пошта";
  }

  if (/user not found|account not found|email not found|no such user|user does not exist|does not exist/.test(normalizedMessage)) {
    return "Користувача з такою електронною поштою не знайдено";
  }

  if (/name not found|no such name|name does not exist/.test(normalizedMessage)) {
    return "Такого імені не знайдено";
  }

  if (/surname|last name/.test(normalizedMessage)) {
    return "Прізвище має містити щонайменше 2 символи";
  }

  if (/first name|name/.test(normalizedMessage)) {
    return "Ім’я має містити щонайменше 2 символи";
  }

  return field ? FIELD_FALLBACKS[field] : fallback;
}

function getFieldFromName(fieldName: string): AuthField | undefined {
  switch (fieldName.toLowerCase().replace(/[_-]/g, "")) {
    case "email":
    case "username":
    case "user":
      return "email";
    case "name":
    case "firstname":
      return "name";
    case "surname":
    case "lastname":
      return "surname";
    case "password":
      return "password";
    case "confirmpassword":
    case "repeatpassword":
      return "confirmPassword";
    default:
      return undefined;
  }
}

function getFieldFromMessage(message: string): AuthField | undefined {
  const normalizedMessage = message.toLowerCase();

  if (
    /confirm|repeat|match|підтвердж|повтор|збіг|не збіга/.test(
      normalizedMessage,
    )
  ) {
    return "confirmPassword";
  }

  if (/password|парол/.test(normalizedMessage)) {
    return "password";
  }

  if (/surname|last name|прізвищ/.test(normalizedMessage)) {
    return "surname";
  }

  if (
    /email|username|user|account|користувач|акаунт|пошт|не знайден|не існує/.test(
      normalizedMessage,
    )
  ) {
    return "email";
  }

  if (/first name|(?:^|\s)name(?:\b|\s)|ім.?я/.test(normalizedMessage)) {
    return "name";
  }

  return undefined;
}

function getMessage(value: unknown): string | undefined {
  if (typeof value === "string" && value.trim()) {
    return value;
  }

  if (Array.isArray(value)) {
    return value.find(
      (item): item is string => typeof item === "string" && Boolean(item.trim()),
    );
  }

  return undefined;
}

export function getAuthFieldErrors(error: unknown): AuthFieldErrors {
  if (error instanceof AuthValidationError) {
    return { [error.field]: error.message };
  }

  const responseData = axios.isAxiosError(error) ? error.response?.data : error;
  const fieldErrors: AuthFieldErrors = {};

  if (!isRecord(responseData)) {
    const message = getMessage(responseData);
    const field = message ? getFieldFromMessage(message) : undefined;
    return field && message ? { [field]: message } : {};
  }

  const errors = responseData.errors;
  if (isRecord(errors)) {
    for (const [fieldName, fieldValue] of Object.entries(errors)) {
      const field = getFieldFromName(fieldName);
      const message = getMessage(fieldValue);
      if (field && message) {
        fieldErrors[field] = getLocalizedAuthMessage(
          message,
          FIELD_FALLBACKS[field],
          field,
        );
      }
    }
  }

  const responseField =
    typeof responseData.field === "string"
      ? getFieldFromName(responseData.field)
      : undefined;
  const responseMessage = getMessage(responseData.message);

  if (responseField && responseMessage) {
    fieldErrors[responseField] = getLocalizedAuthMessage(
      responseMessage,
      FIELD_FALLBACKS[responseField],
      responseField,
    );
  }

  if (Object.keys(fieldErrors).length > 0) {
    return fieldErrors;
  }

  const message = responseMessage;
  const field = message ? getFieldFromMessage(message) : undefined;
  return field && message
    ? {
        [field]: getLocalizedAuthMessage(
          message,
          FIELD_FALLBACKS[field],
          field,
        ),
      }
    : {};
}

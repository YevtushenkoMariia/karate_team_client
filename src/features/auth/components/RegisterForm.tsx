import { useState } from "react";
import type { FormEvent } from "react";
import { EyeIcon, EyeOffIcon, User, Mail, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";

import FormField from "@/shared/components/FormField";
import Button from "@/shared/components/Button";
import type { Role } from "@/shared/domain";
import { getErrorMessage } from "@/shared/utils/errorMessage";
import { useToast } from "@/shared/hooks/useToast";

import { authService } from "../services/auth.service";
import { useAuth } from "../hooks/useAuth";
import {
  getAuthFieldErrors,
  type AuthField,
  type AuthFieldErrors,
} from "../utils/authErrors";

type RegisterFormProps = {
  onLoginClick?: () => void;
};

export default function RegisterForm({ onLoginClick }: RegisterFormProps) {
  const [role, setRole] = useState<Role>("SPORTSMAN");
  const [name, setFirstName] = useState("");
  const [surname, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<AuthFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();
  const { showError } = useToast();

  const clearFieldError = (field: AuthField) => {
    setFieldErrors((previous) => ({ ...previous, [field]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const session = await authService.register({
        role,
        name,
        surname,
        password,
        confirmPassword,
        email,
      });

      login(session);
      // Блок не знімаємо: форма лишається на екрані ще мить до переходу,
      // і тап, що стояв у черзі, встигав відправити запит реєстрації вдруге.
      navigate("/home");
    } catch (error) {
      const errors = getAuthFieldErrors(error);
      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors);
      } else {
        showError(
          getErrorMessage(
            error,
            "Не вдалося зареєструватися. Спробуйте ще раз",
            "Забагато спроб реєстрації. Зачекайте трохи та спробуйте ще раз",
          ),
        );
      }

      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Поля на час запиту заблоковані: fieldset вимикає все, що в ньому. */}
      <fieldset className="space-y-4" disabled={isSubmitting}>
        <div
          role="group"
          aria-label="Роль"
          className="flex rounded-2xl border border-(--grey) bg-(--grey)/30 p-1"
        >
          <button
            type="button"
            onClick={() => setRole("SPORTSMAN")}
            aria-pressed={role === "SPORTSMAN"}
            className={`h-11 flex-1 rounded-xl text-small-bold transition ${
              role === "SPORTSMAN"
                ? "bg-(--red) text-(--white)"
                : "text-(--dark-grey) hover:text-(--red)"
            }`}
          >
            Спортсмен
          </button>
          <button
            type="button"
            onClick={() => setRole("COACH")}
            aria-pressed={role === "COACH"}
            className={`h-11 flex-1 rounded-xl text-small-bold transition ${
              role === "COACH"
                ? "bg-(--red) text-(--white)"
                : "text-(--dark-grey) hover:text-(--red)"
            }`}
          >
            Тренер
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            id="lastName"
            label="Прізвище"
            type="text"
            placeholder="Прізвище"
            required
            minLength={2}
            value={surname}
            onChange={(event) => {
              setLastName(event.target.value);
              clearFieldError("surname");
            }}
            onInvalid={(event) => {
              event.preventDefault();
              setFieldErrors((previous) => ({
                ...previous,
                surname: event.currentTarget.validity.valueMissing
                  ? "Введіть прізвище"
                  : "Прізвище має містити щонайменше 2 символи",
              }));
            }}
            icon={<User className="h-5 w-5" />}
            error={fieldErrors.surname}
          />
          <FormField
            id="firstName"
            label="Ім’я"
            type="text"
            placeholder="Ім’я"
            required
            minLength={2}
            value={name}
            onChange={(event) => {
              setFirstName(event.target.value);
              clearFieldError("name");
            }}
            onInvalid={(event) => {
              event.preventDefault();
              setFieldErrors((previous) => ({
                ...previous,
                name: event.currentTarget.validity.valueMissing
                  ? "Введіть ім’я"
                  : "Ім’я має містити щонайменше 2 символи",
              }));
            }}
            icon={<User className="h-5 w-5" />}
            error={fieldErrors.name}
          />
        </div>

        <FormField
          id="email"
          label="Електронна пошта"
          type="email"
          placeholder="Електронна пошта"
          required
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            clearFieldError("email");
          }}
          onInvalid={(event) => {
            event.preventDefault();
            setFieldErrors((previous) => ({
              ...previous,
              email: event.currentTarget.validity.valueMissing
                ? "Введіть електронну пошту"
                : "Введіть коректну електронну пошту",
            }));
          }}
          icon={<Mail className="h-5 w-5" />}
          error={fieldErrors.email}
        />

        <FormField
          id="password"
          label="Пароль"
          type={showPassword ? "text" : "password"}
          placeholder="Пароль"
          required
          minLength={8}
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            clearFieldError("password");
          }}
          onInvalid={(event) => {
            event.preventDefault();
            setFieldErrors((previous) => ({
              ...previous,
              password: event.currentTarget.validity.valueMissing
                ? "Введіть пароль"
                : "Пароль має містити щонайменше 8 символів",
            }));
          }}
          icon={<Lock className="h-5 w-5" />}
          error={fieldErrors.password}
          trailing={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Приховати пароль" : "Показати пароль"}
              className="flex items-center"
            >
              {showPassword ? (
                <EyeOffIcon className="h-5 w-5 text-(--dark-grey)" />
              ) : (
                <EyeIcon className="h-5 w-5 text-(--dark-grey)" />
              )}
            </button>
          }
        />

        <FormField
          id="confirmPassword"
          label="Підтвердження пароля"
          type={showConfirmPassword ? "text" : "password"}
          placeholder="Підтвердіть пароль"
          required
          minLength={8}
          value={confirmPassword}
          onChange={(event) => {
            setConfirmPassword(event.target.value);
            clearFieldError("confirmPassword");
          }}
          onInvalid={(event) => {
            event.preventDefault();
            setFieldErrors((previous) => ({
              ...previous,
              confirmPassword: event.currentTarget.validity.valueMissing
                ? "Підтвердіть пароль"
                : "Пароль має містити щонайменше 8 символів",
            }));
          }}
          icon={<Lock className="h-5 w-5" />}
          error={fieldErrors.confirmPassword}
          trailing={
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={
                showConfirmPassword ? "Приховати пароль" : "Показати пароль"
              }
              className="flex items-center"
            >
              {showConfirmPassword ? (
                <EyeOffIcon className="h-5 w-5 text-(--dark-grey)" />
              ) : (
                <EyeIcon className="h-5 w-5 text-(--dark-grey)" />
              )}
            </button>
          }
        />

        <Button
          type="submit"
          className="h-12 w-full"
          isLoading={isSubmitting}
          loadingLabel="Створюємо профіль…"
        >
          Зареєструватися
        </Button>

        <p className="text-center text-small text-(--dark-grey)">
          Вже маєте акаунт?{" "}
          <button
            type="button"
            onClick={onLoginClick}
            className="text-small-bold text-(--red) hover:text-(--dark-red)"
          >
            Увійти
          </button>
        </p>
      </fieldset>
    </form>
  );
}

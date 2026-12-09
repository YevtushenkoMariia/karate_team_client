import { useState } from "react";
import type { FormEvent } from "react";
import { User, Lock, EyeIcon, EyeOffIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

import FormField from "@/shared/components/FormField";
import Spinner from "@/shared/components/Spinner";
import { getErrorMessage } from "@/shared/utils/errorMessage";
import { useToast } from "@/shared/hooks/useToast";

import { authService } from "../services/auth.service";
import { useAuth } from "../hooks/useAuth";
import { getAuthFieldErrors, type AuthFieldErrors } from "../utils/authErrors";

type LoginFormProps = {
  onRegisterClick?: () => void;
};

export default function LoginForm({ onRegisterClick }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<AuthFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();
  const { showError } = useToast();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const session = await authService.login({
        email,
        password,
      });

      login(session);
      navigate("/home");
    } catch (error) {
      const errors = getAuthFieldErrors(error);
      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors);
      } else {
        showError(
          getErrorMessage(
            error,
            "Не вдалося увійти. Спробуйте ще раз",
            "Забагато спроб входу. Зачекайте трохи та спробуйте ще раз",
          ),
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Поля на час запиту заблоковані: fieldset вимикає все, що в ньому. */}
      <fieldset className="space-y-4" disabled={isSubmitting}>
        <FormField
          id="email"
          type="email"
          placeholder="Електронна пошта"
          required
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setFieldErrors((previous) => ({ ...previous, email: undefined }));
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
          icon={<User className="h-5 w-5" />}
          error={fieldErrors.email}
        />

        <FormField
          id="password"
          type={showPassword ? "text" : "password"}
          placeholder="Пароль"
          required
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            setFieldErrors((previous) => ({
              ...previous,
              password: undefined,
            }));
          }}
          onInvalid={(event) => {
            event.preventDefault();
            setFieldErrors((previous) => ({
              ...previous,
              password: "Введіть пароль",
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

        <button
          type="submit"
          aria-busy={isSubmitting || undefined}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-(--red) text-button text-(--white) transition hover:bg-(--middle-red) disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:bg-(--red)"
        >
          {isSubmitting && <Spinner />}
          {isSubmitting ? "Входимо…" : "Увійти"}
        </button>

        <p className="text-center text-(--dark-grey) text-small">
          Не маєш профілю?{" "}
          <button
            type="button"
            onClick={onRegisterClick}
            className="text-small-bold text-(--red) hover:text-(--dark-red)"
          >
            Зареєструватися
          </button>
        </p>
      </fieldset>
    </form>
  );
}

import { useState } from "react";
import type { FormEvent } from "react";
import { User, Lock, EyeIcon, EyeOffIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

import FormField from "@/shared/components/FormField";
import { authService } from "../services/auth.service";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "@/shared/utils/errorMessage";
import { useToast } from "@/shared/hooks/useToast";
import {
  getLocalizedAuthMessage,
  getAuthFieldErrors,
  type AuthFieldErrors,
} from "../utils/authErrors";

type LoginFormProps = {
  onRegisterClick?: () => void;
};

export default function LoginForm({
  onRegisterClick,
}: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<AuthFieldErrors>({});

  const navigate = useNavigate();
  const { login } = useAuth();
  const { showError } = useToast();

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setFieldErrors({});

    try {
      const result = await authService.login({
        email,
        password,
      });

      if (result.success) {
        const user = {
          id: String(result.user.id),
          role: result.user.role,
          name: result.user.name,
          surname: result.user.surname,
        };

        login(result.token, user);

        navigate("/home");
      } else {
        const errors = getAuthFieldErrors(result);
        if (Object.keys(errors).length > 0) {
          setFieldErrors(errors);
        } else {
          showError(
            getLocalizedAuthMessage(
              result.message,
              "Не вдалося увійти. Перевірте дані",
            ),
          );
        }
      }
    } catch (error) {
      const errors = getAuthFieldErrors(error);
      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors);
      } else {
        showError(
          getErrorMessage(
            error,
            "Не вдалося увійти. Спробуйте ще раз.",
            "Забагато спроб входу. Зачекайте трохи та спробуйте ще раз.",
          ),
        );
      }
    }
  };

  return (
    <form
      className="space-y-4"
      onSubmit={handleSubmit}
    >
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
              ? "Введіть електронну пошту."
              : "Введіть коректну електронну пошту.",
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
          setFieldErrors((previous) => ({ ...previous, password: undefined }));
        }}
        onInvalid={(event) => {
          event.preventDefault();
          setFieldErrors((previous) => ({
            ...previous,
            password: "Введіть пароль.",
          }));
        }}
        icon={<Lock className="h-5 w-5" />}
        error={fieldErrors.password}
        trailing={
          <button
            type="button"
            onClick={() =>
              setShowPassword((prev) => !prev)
            }
            aria-label={
              showPassword
                ? "Приховати пароль"
                : "Показати пароль"
            }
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

      <div className="flex justify-end">
        <button
          type="button"
          className="text-small font-bold text-(--red) hover:text-(--dark-red)"
        >
          Забули пароль?
        </button>
      </div>

      <button
        type="submit"
        className="h-12 w-full rounded-2xl bg-(--red) text-button text-white transition hover:bg-(--middle-red)"
      >
        Увійти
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
    </form>
  );
}
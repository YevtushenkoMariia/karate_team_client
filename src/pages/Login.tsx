import { useNavigate } from "react-router-dom";

import { AuthCard, AuthLayout, LoginForm } from "@/features/auth";

export default function Login() {
  const navigate = useNavigate();

  return (
    <AuthLayout>
      <AuthCard
        title="З поверненням"
        subtitle="Увійдіть, щоб побачити свої групи й тренування"
      >
        <LoginForm onRegisterClick={() => navigate("/register")} />
      </AuthCard>
    </AuthLayout>
  );
}

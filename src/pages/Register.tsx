import { useNavigate } from "react-router-dom";

import { AuthCard, AuthLayout, RegisterForm } from "@/features/auth";

export default function Register() {
  const navigate = useNavigate();

  return (
    <AuthLayout>
      <AuthCard
        title="Почнімо"
        subtitle="Створіть профіль, а далі приєднаєтеся до групи за кодом від тренера"
      >
        <RegisterForm onLoginClick={() => navigate("/login")} />
      </AuthCard>
    </AuthLayout>
  );
}

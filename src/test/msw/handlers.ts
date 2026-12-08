import { http, HttpResponse } from "msw";

// У тестах VITE_API_URL порожній — шляхи відносні до origin документа.
const API_URL = import.meta.env.VITE_API_URL ?? "";

export const VALID_PASSWORD = "correct-password";

export const LOGGED_IN_USER = {
  id: "11111111-1111-1111-1111-111111111111",
  role: "SPORTSMAN",
  name: "Марія",
  surname: "Євтушенко",
};

export const handlers = [
  http.post(`${API_URL}/api/v1/auth/login`, async ({ request }) => {
    const body = (await request.json()) as { password?: string };

    if (body.password !== VALID_PASSWORD) {
      return HttpResponse.json(
        { message: "Invalid email or password" },
        { status: 401 },
      );
    }

    return HttpResponse.json({
      success: true,
      message: "User logged in successfully",
      code: 200,
      token: "test-token",
      refreshToken: "test-refresh-token",
      // Сервер віддає більше полів — схема має їх відсікти.
      user: {
        ...LOGGED_IN_USER,
        email: "mariia@example.com",
        status: "ACTIVE",
      },
    });
  }),
  // Вихід: сервер відкликає refresh-токен і нічого не повертає.
  http.post(
    `${API_URL}/api/v1/auth/logout`,
    () => new HttpResponse(null, { status: 204 }),
  ),
];

import api from "@/shared/api/axios.api";
import { ENDPOINTS } from "@/shared/api/endpoints";
import { parseApiResponse } from "@/shared/api/apiContract";

import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from "../types/auth.types";

import { loginResponseSchema, registerResponseSchema } from "./auth.schemas";

export const login = async (
  credentials: LoginRequest,
): Promise<LoginResponse> => {
  const response = await api.post(ENDPOINTS.auth.login, credentials);

  return parseApiResponse(loginResponseSchema, response.data, "вхід");
};

export const register = async (
  requestData: RegisterRequest,
): Promise<RegisterResponse> => {
  const response = await api.post(ENDPOINTS.auth.register, requestData);

  return parseApiResponse(registerResponseSchema, response.data, "реєстрація");
};

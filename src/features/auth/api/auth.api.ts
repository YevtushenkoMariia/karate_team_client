import api from "@/shared/api/axios.api";
import { parseApiResponse } from "@/shared/api/apiContract";
import { ENDPOINTS } from "@/shared/api/endpoints";

import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
} from "../types/auth.types";

import { authResponseSchema } from "./auth.schemas";

export const login = async (
  credentials: LoginRequest,
): Promise<AuthResponse> => {
  const response = await api.post(ENDPOINTS.auth.login, credentials);

  return parseApiResponse(authResponseSchema, response.data, "вхід");
};

export const register = async (
  requestData: RegisterRequest,
): Promise<AuthResponse> => {
  const response = await api.post(ENDPOINTS.auth.register, requestData);

  return parseApiResponse(authResponseSchema, response.data, "реєстрація");
};

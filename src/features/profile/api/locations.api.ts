import api from "@/shared/api/axios.api";
import { ENDPOINTS } from "@/shared/api/endpoints";
import { parseApiResponse } from "@/shared/api/apiContract";

import type { LocationDto } from "../types/locations.types";

import { locationsSchema } from "./profile.schemas";

export const getCities = async (
  signal?: AbortSignal,
): Promise<LocationDto[]> => {
  const response = await api.get(ENDPOINTS.location.cities, { signal });

  return parseApiResponse(locationsSchema, response.data, "список міст");
};

export const getClubs = async (
  signal?: AbortSignal,
): Promise<LocationDto[]> => {
  const response = await api.get(ENDPOINTS.location.clubs, { signal });

  return parseApiResponse(locationsSchema, response.data, "список клубів");
};

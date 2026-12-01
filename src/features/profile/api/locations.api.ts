import api from "@/shared/api/axios.api";
import { ENDPOINTS } from "@/shared/api/endpoints";
import type { LocationDto } from "../types/locations.type";

export const getCities = async (
  signal?: AbortSignal,
): Promise<LocationDto[]> => {
  const response = await api.get<LocationDto[]>(ENDPOINTS.location.cities, {
    signal,
  });
  return response.data;
};

export const getClubs = async (
  signal?: AbortSignal,
): Promise<LocationDto[]> => {
  const response = await api.get<LocationDto[]>(ENDPOINTS.location.clubs, {
    signal,
  });
  return response.data;
};



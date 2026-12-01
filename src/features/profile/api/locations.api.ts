import api from "@/shared/api/axios.api";
import { ENDPOINTS } from "@/shared/api/endpoints";
import type { LocationDto } from "../types/locations.type";

export const getCities = async (): Promise<LocationDto[]> => {
  const response = await api.get<LocationDto[]>(ENDPOINTS.location.cities);
  return response.data;
};

export const getClubs = async (): Promise<LocationDto[]> => {
  const response = await api.get<LocationDto[]>(ENDPOINTS.location.clubs);
  return response.data;
};



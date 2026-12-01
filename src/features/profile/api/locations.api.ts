import api from "@/shared/api/axios.api";
import type { LocationDto } from "../types/locations.type";

export const getCities = async (): Promise<LocationDto[]> => {
  const response = await api.get<LocationDto[]>("/api/location/cities");
  return response.data;
};

export const getClubs = async (): Promise<LocationDto[]> => {
  const response = await api.get<LocationDto[]>("/api/location/clubs");
  return response.data;
};



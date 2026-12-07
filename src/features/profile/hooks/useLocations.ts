import { useQuery } from "@tanstack/react-query";

import type { LocationDto } from "../types/locations.types";
import { getCities, getClubs } from "../api/locations.api";

export const locationKeys = {
  all: ["locations"] as const,
};

export type Locations = {
  cities: LocationDto[];
  clubs: LocationDto[];
};

/**
 * Міста й клуби тягнемо одним запитом через Promise.all: вони потрібні
 * формі одночасно, тому й стан завантаження та помилки — один.
 */
export function useLocations() {
  return useQuery({
    queryKey: locationKeys.all,
    queryFn: async ({ signal }): Promise<Locations> => {
      const [cities, clubs] = await Promise.all([
        getCities(signal),
        getClubs(signal),
      ]);

      return { cities, clubs };
    },
    staleTime: 5 * 60_000,
  });
}

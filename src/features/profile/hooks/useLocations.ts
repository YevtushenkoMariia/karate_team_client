import { useQuery } from "@tanstack/react-query";

import { getCities, getClubs } from "../api/locations.api";

export const locationKeys = {
  all: ["locations"] as const,
  cities: () => [...locationKeys.all, "cities"] as const,
  clubs: () => [...locationKeys.all, "clubs"] as const,
};

export function useLocations() {
  const citiesQuery = useQuery({
    queryKey: locationKeys.cities(),
    queryFn: ({ signal }) => getCities(signal),
    staleTime: 5 * 60_000,
  });
  const clubsQuery = useQuery({
    queryKey: locationKeys.clubs(),
    queryFn: ({ signal }) => getClubs(signal),
    staleTime: 5 * 60_000,
  });

  return { citiesQuery, clubsQuery };
}

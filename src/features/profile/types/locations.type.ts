import type { Id } from "@/shared/types/id.types";

export type LocationOption = {
  id?: Id;
  name?: string;
  value?: string;
};

export type LocationDto = {
  id: Id;
  name: string;
};

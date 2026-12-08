import type { Id } from "./id";

/** Місто або клуб: і як варіант у списку, і як значення у профілі. */
export type LocationOption = {
  id: Id;
  name: string;
};

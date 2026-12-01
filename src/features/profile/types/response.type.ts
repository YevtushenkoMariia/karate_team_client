import type { Id } from "@/shared/types/id.types";

export type ProfileResponse = {
  birth_date: string;
  city: {
    id: Id;
    name: string;
  };
  club: {
    id: Id;
    name: string;
  };
  email: string;
  gender: string;
  id: Id;
  karate_level: string;
  name: string;
  surname: string;
  phone_number: string;
  position: string;
  role: string;
  specialization: string;
};

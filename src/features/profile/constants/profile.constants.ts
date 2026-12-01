import { SportsmanStatus } from "@/shared/types/sportsmanStatus.types";
import { sportsmeStatusConvertor } from "@/shared/utils/sportsmen";

export const STATUS_OPTIONS: { value: SportsmanStatus; label: string }[] =
  Object.values(SportsmanStatus).map((value) => ({
    value,
    label: sportsmeStatusConvertor(value),
  }));

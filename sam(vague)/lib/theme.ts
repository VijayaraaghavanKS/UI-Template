export type Vertical =
  | "dental"
  | "derma"
  | "peds"
  | "vet"
  | "physio"
  | "cosmetic"
  | "eye"
  | "ent"
  | "fertility"
  | "wellness";

export const VERTICAL_LABEL: Record<Vertical, string> = {
  dental: "Dental",
  derma: "Dermatology",
  peds: "Pediatrics",
  vet: "Veterinary",
  physio: "Physiotherapy",
  cosmetic: "Cosmetic",
  eye: "Eye Care",
  ent: "ENT",
  fertility: "Fertility",
  wellness: "Wellness",
};

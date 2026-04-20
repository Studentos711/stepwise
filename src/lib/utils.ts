import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const STATUS_LABELS: Record<string, string> = {
  a_postuler: "À postuler",
  envoye: "Envoyé",
  relance: "Relance",
  entretien: "Entretien",
  accepte: "Accepté",
  refuse: "Refusé",
  sans_suite: "Sans suite",
};

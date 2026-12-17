import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** combina clases condicionales y resuelve conflictos de tailwind */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

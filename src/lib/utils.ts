import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ================= STATUS BADGE HELPER =================

export const getStatusBadgeClasses = (status: string) => {
  switch (status) {
    case "processing":
      return "bg-yellow-100 text-yellow-700 border border-yellow-300";

    case "completed":
      return "bg-green-100 text-green-700 border border-green-300";

    case "declined":
      return "bg-red-100 text-red-700 border border-red-300";

    default:
      return "bg-gray-100 text-gray-700 border border-gray-300";
  }
};
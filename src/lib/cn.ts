import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Without this, `text-title text-muted` would be merged as two colours.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["hero", "title", "lead"],
      radius: ["card", "panel"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

import {
  IBM_Plex_Sans,
  IBM_Plex_Sans_Arabic,
  Quicksand,
} from "next/font/google";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-sans",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-arabic",
});

// The "iThing" wordmark only.
const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-quicksand",
});

export const fontVariables = [plexSans, plexArabic, quicksand]
  .map((font) => font.variable)
  .join(" ");

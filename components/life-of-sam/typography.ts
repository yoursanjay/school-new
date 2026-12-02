import { Nunito, Poppins } from "next/font/google";

export const losHeadingFont = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-los-heading",
  display: "swap",
});

export const losBodyFont = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-los-body",
  display: "swap",
});

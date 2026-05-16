import { Figtree, Fredoka } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "BrightCampus",
  description: "A modern university landing page.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${figtree.variable} ${fredoka.variable} h-full antialiased`}>
      <body className={`min-h-full flex flex-col ${figtree.className}`}>{children}</body>
    </html>
  );
}

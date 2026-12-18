import { Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";

const display = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--f-display" });
const hand = Caveat({ subsets: ["latin"], variable: "--f-hand" });

export const metadata = {
  title: "a little story for cece",
  description: "A little timeline of moments and memories.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${display.variable} ${hand.variable}`}>{children}</body>
    </html>
  );
}

import { Suspense } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Preloader } from "./components/Preloader";
import { FloatingDock } from "./components/FloatingDock";
import { SmoothScroll } from "./components/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
  <Preloader />

  {children}
  <SmoothScroll />
        <Suspense fallback={null}><FloatingDock /></Suspense>
</body>
    </html>
  );
}
export const metadata: Metadata = {
  title: "Muhammad Shakeeb | Full-Stack & AI Developer",
  description:
    "Portfolio of Muhammad Shakeeb: Full-Stack Next.js, Gemini AI apps, and ISO C11 systems engineering.",
};

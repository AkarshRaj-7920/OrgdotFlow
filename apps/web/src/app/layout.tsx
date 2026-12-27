import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Org.Flow — The operating system for modern agencies",
  description:
    "Manage people, projects, clients, and finances from one intelligent workspace.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="bg-stone-50 dark:bg-[#15171B] text-neutral-800 dark:text-gray-50 font-sans antialiased transition-colors duration-500">
        {children}
      </body>
    </html>
  );
}

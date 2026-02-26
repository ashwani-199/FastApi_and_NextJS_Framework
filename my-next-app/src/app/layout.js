"use client";
import { usePathname } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// export const metadata = {
//   title: "Patient Management System",
//   description: "A web application for managing patient records, appointments, and medical history.",
// };

export default function RootLayout({ children }) {
  const pathname = usePathname();

  const renderLink = (href, label, extraClass = "") => {
    if (pathname === href) {
      // already on this page; render a non-clickable span to avoid reload
      return (
        <span className={`text-white mr-4 ${extraClass}`}>{label}</span>
      );
    }
    return (
      <Link href={href} className={`text-white mr-4 ${extraClass}`}> {label} </Link>
    );
  };

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <nav className="flex gap-4 bg-gray-800 p-4">
          {renderLink("/", "LOGO")}
          {renderLink("/", "Home")}
          {renderLink("/blog", "Patients", "mr-0")}
        </nav>
        {children}
      </body>
    </html>
  );
}

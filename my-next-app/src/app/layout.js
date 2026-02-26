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

export const metadata = {
  title: "Patient Management System",
  description: "A web application for managing patient records, appointments, and medical history.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <nav className="flex gap-4 bg-gray-800 p-4">
        <Link href="/" className="text-white mr-4">LOGO</Link>
        <Link href="/" className="text-white mr-4">Home</Link>
        <Link href="/blog" className="text-white">Blog</Link>
      </nav>
        {children}
      </body>
    </html>
  );
}

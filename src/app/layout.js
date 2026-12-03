import { Geist, Geist_Mono } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import FlashPopup from "@/components/layout/FlashPopup";
import SmoothScroll from "@/components/home/SmoothScroll";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat.jsx";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Al Raheem Fashion",
  description: "Created by Badr website Consultant",
};

export default function RootLayout({ children }) {
  return (
    <html 
      lang="en" 
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning><SmoothScroll>{children}</SmoothScroll></body>
      <WhatsAppFloat />
      <FlashPopup />
    </html>
  );
}
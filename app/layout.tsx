import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Topbar from "@/components/layout/Topbar";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "VERIDEX | Forensic Compliance Intelligence",
  description: "Forensic Financial Crime & ISO Compliance Intelligence Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${jetbrainsMono.variable} font-mono antialiased bg-bg-base`}>
        <div className="flex flex-col min-h-screen relative z-10">
          <Topbar />
          <main className="flex-1 p-8 px-10">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

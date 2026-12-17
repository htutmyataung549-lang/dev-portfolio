import type { Metadata } from "next";
import { Roboto, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import SplashProvider from "@/components/ui/SplashProvider";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Htut Myat Aung | Full Stack Developer",
  description:
    "Full Stack Developer portfolio showcasing modern web applications, enterprise systems, and DevOps certifications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${roboto.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased bg-[#080510] text-white">
        <SplashProvider>{children}</SplashProvider>
        <Toaster position="top-right" richColors theme="dark" />
      </body>
    </html>
  );
}

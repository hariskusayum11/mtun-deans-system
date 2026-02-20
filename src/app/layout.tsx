import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Providers from "@/app/providers";
import ToasterProvider from "@/components/providers/ToasterProvider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MTUN Deans System",
  description: "Malaysian Technical University Network - Deans Collaboration System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <ToasterProvider />
          {children}
        </Providers>
      </body>
    </html>
  );
}

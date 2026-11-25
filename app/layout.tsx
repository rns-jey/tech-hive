import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";

import ModalProvider from "@/components/providers/modal-provider";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tech Hive",
  description:
    "A vibrant developer community where tech enthusiasts connect, share ideas, and explore coding tutorials, articles, and projects in a collaborative environment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className={inter.className}>
        <ModalProvider />
        {children}
      </body>
    </html>
  );
}

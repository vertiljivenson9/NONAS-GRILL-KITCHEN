import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nona's Grill & Kitchen | Restaurante Grill en Sosúa, RD",
  description:
    "Cortes premium, hamburguesas artesanales y cocina al fuego en Sosúa, República Dominicana. El mejor grill & kitchen de la zona. ¡Reserva tu mesa!",
  keywords: [
    "Nona's Grill",
    "restaurante Sosúa",
    "grill restaurante",
    "hamburguesas gourmet",
    "steaks",
    "parrilla",
    "República Dominicana",
    "cortes premium",
    "BBQ",
  ],
  authors: [{ name: "Nona's Grill & Kitchen" }],
  icons: {
    icon: "/images/logo-grill.png",
  },
  openGraph: {
    title: "Nona's Grill & Kitchen | Restaurante Grill en Sosúa",
    description:
      "Donde el fuego conoce el sabor. Cortes premium, hamburguesas artesanales y cocina al fuego en el corazón de Sosúa.",
    siteName: "Nona's Grill & Kitchen",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}

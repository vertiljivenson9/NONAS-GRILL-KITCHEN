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
  title: "Casa Coco | Restaurante Caribeño en Sosúa, República Dominicana",
  description:
    "Descubre los sabores auténticos del Caribe en Casa Coco, Sosúa. Gastronomía dominicana, mariscos frescos y cócteles tropicales en un ambiente tropical. ¡Reserva tu mesa ahora!",
  keywords: [
    "Casa Coco",
    "restaurante Sosúa",
    "comida dominicana",
    "República Dominicana",
    "mariscos frescos",
    "sancocho",
    "cocina caribeña",
    "bar tropical",
    "piña colada",
    "mama juana",
    "Sosúa restaurant",
  ],
  authors: [{ name: "Casa Coco Restaurante" }],
  icons: {
    icon: "/images/logo-coco.png",
  },
  openGraph: {
    title: "Casa Coco | Restaurante Caribeño en Sosúa",
    description:
      "Sabor caribeño auténtico. Gastronomía dominicana, mariscos frescos y cócteles tropicales en el corazón de Sosúa.",
    siteName: "Casa Coco Restaurante",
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

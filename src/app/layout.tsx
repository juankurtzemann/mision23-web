import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Misión 23",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  description:
    "Juan Kurtzemann recorre las 23 provincias argentinas en 23 días para juntar 100.000 platos de comida junto a Bancos de Alimentos de Argentina. Sumate a la misión.",
  metadataBase: new URL("https://mision23.com"),
  openGraph: {
    title: "Misión 23 — 100.000 Platos de Comida",
    description:
      "23 provincias, 23 días, 1 misión: transformar kilómetros en comida para quienes más lo necesitan.",
    url: "https://mision23.com",
    siteName: "Misión 23",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Misión 23 — 100.000 Platos de Comida",
    description:
      "23 provincias, 23 días, 1 misión: transformar kilómetros en comida para quienes más lo necesitan.",
    creator: "@juankurtzemann",
  },
  authors: [{ name: "Juan Ignacio Kurtzemann" }],
  keywords: [
    "misión 23",
    "argentina",
    "banco de alimentos",
    "23 provincias",
    "donación",
    "solidaridad",
    "juan kurtzemann",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-AR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800;900&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}

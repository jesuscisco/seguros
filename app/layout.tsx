import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CISCO Seguros | Protegemos lo que más importa",
  description:
    "Asesoría personalizada en seguros para personas, familias y empresas. Atención en Hermosillo, Sonora.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX">
      <body>{children}</body>
    </html>
  );
}

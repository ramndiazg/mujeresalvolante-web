import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Mujeres al Volante RD",
    template: "%s · Mujeres al Volante RD",
  },
  description:
    "Fundación que enseña a conducir a mujeres dominicanas y las acompaña hasta obtener su licencia. Alcance nacional desde 2017.",
  openGraph: {
    siteName: "Mujeres al Volante RD",
    locale: "es_DO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mujeres al Volante RD",
  description:
    "Fundación que enseña a conducir a mujeres dominicanas y las acompaña hasta obtener su licencia.",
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
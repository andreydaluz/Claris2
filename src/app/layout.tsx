import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Claris Casa & Clube — Casas exclusivas na Barra da Tijuca | CH Barra",
  description:
    "Casas exclusivas de 3 e 4 suítes com até 580m² no Parque das Rosas, Barra da Tijuca. Condomínio fechado com lazer completo. Conheça o Claris Casa & Clube.",
  openGraph: {
    title: "Claris Casa & Clube — Casas exclusivas na Barra da Tijuca",
    description:
      "Casas exclusivas de 3 e 4 suítes com até 580m² no Parque das Rosas, Barra da Tijuca.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}

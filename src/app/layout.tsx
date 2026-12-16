import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Moneta Complementare Decentralizzata",
  description: "Portale per emissione distribuita, carta libera, QR/AI e registro fiscale misto",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it">
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}

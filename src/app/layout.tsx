import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "SOFT"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CEC | Tu primera victoria inicia aquí",
  description:
    "Acompañamiento de Cálculo para universitarios: sesiones en vivo cada jueves, sesiones grabadas tipo 1 a 1 y resolución de tus propios ejercicios. Empieces de cero o ya hayas jalado.",
  openGraph: {
    title: "CEC | Tu primera victoria inicia aquí",
    description:
      "Entiende Cálculo y apruébalo con un acompañamiento hecho para tu situación.",
    locale: "es_PE",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0B0A",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${fraunces.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

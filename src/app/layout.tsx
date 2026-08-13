import type { Metadata } from "next";
import { Cormorant_Garamond, Josefin_Sans, Great_Vibes } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ReservationModal } from "@/components/ReservationModal";
import { ReservationProvider } from "@/components/ReservationContext";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const body = Josefin_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const script = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Emem's Kitchen | African Takeaway & Catering in Prestwich",
  description:
    "Emem's Kitchen — authentic African & Afro-Caribbean takeaway and catering at 11 Clifton Road, Prestwich, Manchester. Jollof, stews, and event catering. Call +44 7468 212407.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${script.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--cream)]">
        <ReservationProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <ReservationModal />
        </ReservationProvider>
      </body>
    </html>
  );
}

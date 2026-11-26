import type { Metadata, Viewport } from "next";
import { Great_Vibes, Inter, Noto_Nastaliq_Urdu, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter", display: "swap" });
const urdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "600"],
  variable: "--font-nastaliq",
  display: "swap",
});
const script = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-great-vibes", display: "swap" });

export const metadata: Metadata = {
  title: "Festrax · Marquee and wedding hall management",
  description:
    "Festrax is the management system for marquees and wedding halls: bookings, calendar, advances and payments, catering, staff, invoices and records, all in one place.",
  openGraph: {
    title: "Festrax · Smart Marquee Management",
    description: "Bookings, payments and records for your marquee or wedding hall, all in one place.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#7A1F3D",
};

/** Applies the saved theme before first paint to avoid a flash. */
const themeScript = `try{var t=localStorage.getItem("festrax-theme");if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} ${urdu.variable} ${script.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

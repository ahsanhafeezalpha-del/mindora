import type { Metadata, Viewport } from "next";
import { Brygada_1918, Poppins, Urbanist } from "next/font/google";
import { MotionProvider } from "@/components/motion-provider";
import "./globals.css";

const brygada = Brygada_1918({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-brygada",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-urbanist",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mindora — Smarter Mental Health, Powered by AI",
  description:
    "Mindora turns sleep, HRV and everyday signals into calm, personal mental health guidance — with human care when you need more.",
  applicationName: "Mindora",
  keywords: [
    "mental health",
    "AI wellness",
    "HRV",
    "sleep",
    "personalized care",
    "Mindora",
  ],
  openGraph: {
    title: "Mindora — Smarter Mental Health, Powered by AI",
    description:
      "Instant mental health insight, personal guidance and human care. A quieter kind of intelligence.",
    type: "website",
    siteName: "Mindora",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mindora — A quieter kind of intelligence",
    description:
      "Personal mental health insight, guidance and care. Anytime, anywhere.",
  },
};

export const viewport: Viewport = {
  themeColor: "#EEF0E4",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${brygada.variable} ${poppins.variable} ${urbanist.variable}`}
    >
      <body>
        <a className="skip-link" href="#home">
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}

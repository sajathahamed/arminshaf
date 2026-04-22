import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mohamed Inshaf | Full Stack Developer",
  description:
    "Full Stack Developer & Backend Specialist based in Colombo, Sri Lanka. Expert in Spring Boot, MERN Stack, and modern web technologies.",
  keywords: [
    "Mohamed Inshaf",
    "Full Stack Developer",
    "Backend Developer",
    "Colombo",
    "Sri Lanka",
    "MERN Stack",
    "Spring Boot",
    "React",
    "Next.js",
  ],
  openGraph: {
    title: "Mohamed Inshaf | Full Stack Developer",
    description:
      "Full Stack Developer & Backend Specialist based in Colombo, Sri Lanka.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${dmSans.variable} font-body antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Great_Vibes } from "next/font/google";
import { wedding } from "./wedding";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const script = Great_Vibes({
  variable: "--font-invitation",
  subsets: ["latin"],
  weight: "400",
});

const invitationTitle = `Wedding of ${wedding.couple} - You're Invited!`;
const invitationDescription = `Celebrate with us on ${wedding.date}. Please RSVP by ${wedding.deadline}.`;
const invitationImage = {
  url: "/wedding-share-preview.jpg",
  width: 1200,
  height: 630,
  alt: `${wedding.couple}’s wedding invitation with a sage-green envelope and white flowers`,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ni-tylor-rsvp.vercel.app"),
  title: `${wedding.couple} | Wedding RSVP`,
  description: `Join ${wedding.couple} in celebrating their wedding on ${wedding.date}.`,
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    url: "/",
    title: invitationTitle,
    description: invitationDescription,
    images: [{ ...invitationImage, type: "image/jpeg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: invitationTitle,
    description: invitationDescription,
    images: [invitationImage],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${script.variable}`}>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Assistant, Plus_Jakarta_Sans } from "next/font/google";

import { TooltipProvider } from "@/components/ui/tooltip";
import { DIRECTION, LOCALE, tr } from "@/lib/i18n";

import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-ui",
  weight: ["400", "500", "600", "700", "800"],
});

// Assistant carries Hebrew and Latin; it leads the stack in a Hebrew install.
const assistant = Assistant({
  display: "swap",
  subsets: ["hebrew", "latin"],
  variable: "--font-ui-he",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: tr("SignuDoc"),
  description: tr(
    "Free e-signature software for small businesses. Upload, send, sign — no enterprise circus required.",
  ),
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html dir={DIRECTION} lang={LOCALE}>
      <body
        className={`${plusJakartaSans.variable} ${LOCALE === "he" ? assistant.variable : ""} antialiased`}
      >
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}

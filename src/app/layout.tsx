import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Consulting | Strategy. Implementation. Results.",
  description:
    "We help businesses harness the power of AI to transform operations, reduce costs, and unlock new revenue streams.",
  openGraph: {
    title: "AI Consulting | Strategy. Implementation. Results.",
    description:
      "We help businesses harness the power of AI to transform operations, reduce costs, and unlock new revenue streams.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}

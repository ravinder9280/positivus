import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const space_grotesk = Space_Grotesk({
  subsets: ["latin"],
});



export const metadata: Metadata = {
  title: "Positivus",
  description: "Made by Ravinder",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <link
        rel="icon"
        href="/Logo.svg"
        type="image/svg+xml"
      />
      <body
        className={`${space_grotesk.className}  antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

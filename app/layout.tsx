import "./globals.css";
import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ultimate Digitizing",
  description: "Professional embroidery digitizing services with fast turnaround and premium quality.",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* ✅ NAVBAR COMPONENT */}
        <Navbar />

        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}

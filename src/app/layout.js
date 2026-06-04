import { Rubik } from "next/font/google";
import "./globals.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "The Pflugerville Roofing Company | High-Authority Roofing Solutions",
  description: "The leading authority in Central Texas roofing, offering uncompromising structural integrity and professional accountability.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth overflow-x-hidden w-full">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${rubik.className} bg-background text-on-surface antialiased overflow-x-hidden w-full relative`}>
        {children}
      </body>
    </html>
  );
}

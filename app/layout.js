import "./globals.css";
import { Inter, Roboto_Mono } from "next/font/google";

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
})

const roboto_mono = Roboto_Mono({
    subsets: ['latin'],
    variable: '--font-roboto-mono',
    display: 'swap',
})

export const metadata = {
  title: "Sam's website",
  description: "Personal website of Sam (Weng Haishi), software engineer and OrcaCloud lead at OrcaSlicer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${roboto_mono.variable}`}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}

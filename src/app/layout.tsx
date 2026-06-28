import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "ShopFeel | Dopamine Shopping Simulator",
  description: "Capture the psychological thrill of high-end retail therapy without the financial consequence.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "ShopFeel",
  },
  icons: {
    icon: "/icons/icon-192.png",
    apple: "/icons/icon-192.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#fc8019",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} light`}>
      <head>
        <link 
          rel="stylesheet" 
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0" 
        />
      </head>
      <body className="bg-surface-dim min-h-screen flex justify-center items-start">
        <div className="w-full max-w-7xl min-h-screen bg-background md:border-x md:border-outline-variant/10 md:shadow-[0_0_40px_rgba(0,0,0,0.08)] relative flex flex-col overflow-x-hidden">
          {children}
        </div>
      </body>
    </html>
  );
}

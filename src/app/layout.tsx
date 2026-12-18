import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export const metadata: Metadata = {
  title: "Abinandha KP | Full Stack Developer",
  description:
  "Portfolio of Abinandha KP, a Computer Science graduate and Python Full Stack Developer interested in building modern web applications using Python, Django, FastAPI, and React.",

keywords: [
  "Abinandha KP",
  "Python Developer",
  "Python Full Stack Developer",
  "Django Developer",
  "FastAPI Developer",
  "React Developer",
  "Portfolio",
  "Software Engineer",
],

authors: [{ name: "Abinandha KP" }],
creator: "Abinandha KP",
  metadataBase: new URL("https://abinandha-portfolio.vercel.app/"),

  verification: {
    google: "Wc2XA2lZzY-MKvNkPnObX51i7W9XhEH3LwMLIefSHNk"
  },

  openGraph: {
  title: "Abinandha KP | Portfolio",
  description:
    "Modern developer portfolio built with Next.js and React.",
  url: "https://abinandha-portfolio.vercel.app/",
  siteName: "Abinandha KP Portfolio",
  locale: "en_US",
  type: "website",
},

  twitter: {
    card: "summary_large_image",
    title: "Abinandha KP | Portfolio",
    description:
      "Modern developer portfolio built with Next.js and React.",
    
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className={`${spaceGrotesk.className} min-h-full flex flex-col`}>
        {children}
      </body>
    </html>
  );
}

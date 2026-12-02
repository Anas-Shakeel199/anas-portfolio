import { CustomCursor } from "@/components/CustomCursor";
import { SmoothScroll } from "@/components/SmoothScroll";
import { RouteTransition } from "@/components/RouteTransition";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";

const spaceGrotesk = localFont({
  src: "../fonts/SpaceGrotesk.woff2",
  variable: "--font-space-grotesk",
  display: "swap",
  weight: "500 700",
});

const inter = localFont({
  src: "../fonts/Inter.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "400 600",
});

const jetbrainsMono = localFont({
  src: "../fonts/JetBrainsMono.woff2",
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: "500 600",
});

export const metadata: Metadata = {
  title: {
    default: "Anas Shakeel | Full Stack Developer & AI Automation",
    template: "%s | Anas Shakeel",
  },
  description:
    "Portfolio of Anas Shakeel, a Full Stack Developer specializing in AI automation, modern web platforms, and end-to-end product engineering.",
  openGraph: {
    title: "Anas Shakeel | Full Stack Developer & AI Automation",
    description:
      "Portfolio of Anas Shakeel, a Full Stack Developer specializing in AI automation.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anas Shakeel | Full Stack Developer & AI Automation",
    description:
      "Portfolio of Anas Shakeel, a Full Stack Developer specializing in AI automation.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col bg-canvas font-sans text-text"
      >
        <SmoothScroll />
        <CustomCursor />
        <Preloader />
        <RouteTransition />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
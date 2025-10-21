import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Notes App - Professional Note Taking",
  description: "A modern, clean, and professional note-taking app with Google Keep-like interface, featuring real-time collaboration, dark mode, and mobile responsiveness.",
  keywords: ["notes", "note-taking", "professional", "google keep", "productivity", "mobile", "responsive"],
  authors: [{ name: "Notes App Team" }],
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Notes App - Professional Note Taking",
    description: "Modern note-taking app with clean interface and powerful features",
    url: "https://your-app.netlify.app",
    siteName: "Notes App",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Notes App - Professional Note Taking",
    description: "Modern note-taking app with clean interface and powerful features",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}

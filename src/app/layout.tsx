import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "PLUS+ HEALTH | Autism Centre of Excellence",
  description: "Transforming Autism Care Through Early Intervention, Integrated Therapy, and Measurable Outcomes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="antialiased bg-slate-50 text-slate-900 font-sans min-h-screen">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}


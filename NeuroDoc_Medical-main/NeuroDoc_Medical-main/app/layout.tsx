import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import Provider from "./provider";
import { Toaster } from "sonner";
import { cn } from "@/lib/utils";

// Fonts
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});
const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Neuro-Doc | AI Health Companion",
  description:
    "Neuro-Doc is your intelligent AI health companion — talk, diagnose, and receive instant medical insights with cutting-edge AI doctors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body
          className={cn(
            `${inter.variable} ${poppins.variable}`,
            "antialiased min-h-screen bg-gradient-to-br from-white via-[#E3F2FD] to-[#E0F7FA] text-black selection:bg-teal-200 selection:text-black transition-all duration-500"
          )}
        >
          {/* Page Content */}
          <Provider>{children}</Provider>

          {/* Toaster for notifications */}
          <Toaster
            position="top-center"
            toastOptions={{
              classNames: {
                toast:
                  "bg-white/90 backdrop-blur-md border border-[#B3E5FC] shadow-lg rounded-xl",
                title: "text-black font-semibold",
                description: "text-black",
              },
            }}
          />
        </body>
      </html>
    </ClerkProvider>
  );
}
  
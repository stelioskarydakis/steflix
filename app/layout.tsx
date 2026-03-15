import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { MyListProvider } from "@/context/MyListContext";
import { ToastProvider } from "@/context/ToastContext";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Steflix",
  description: "Stelios' Movie Directory",
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <TooltipProvider>
          <ToastProvider>
            <AuthProvider>
            <MyListProvider>{children}</MyListProvider>
          </AuthProvider>
          </ToastProvider>
        </TooltipProvider>
        <Toaster />
      </body>
    </html>
  );
};

export default RootLayout;

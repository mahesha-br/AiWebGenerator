import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import {
  ClerkProvider,
} from '@clerk/nextjs'
import Provider from "./provider";
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner";



export const metadata: Metadata = {



  title: "AI Website Generator",
  description: "Generate, edit, and explore UI designs with AI.",
  icons: {
    icon: "logo.svg",

  },
  openGraph: {
    images: [
      {
        url: "logo.png",
        width: 1200,
        height: 630,
        alt: "AI website generator",
      },
    ],
  },
  twitter: {
    images: ["/ai website generator.png"],
  },
};
const outfit = Outfit({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body
          className={outfit.className}
        >
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
            disableTransitionOnChange
          >
            <Provider>
              {children}
              <Toaster />
            </Provider>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}

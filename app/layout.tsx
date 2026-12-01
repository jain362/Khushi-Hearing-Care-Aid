import type React from "react"
import type { Metadata } from "next"
import { Poppins, Inter, Roboto, Open_Sans } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/contexts/AuthContext"
import { ToastProvider, Toaster } from "@/components/ui/simple-toast"

import WhatsAppChat from "@/components/whatsapp-chat" // Auto-import

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
})

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
})

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Khushi Hearing Aid – Premium Hearing Care & Health Technology",
  description:
    "Khushi Hearing Aid (Khushi Enterprises) in Indore provides modern hearing aids, careful counselling, and trusted health-tech guidance, led by journalist Shailendra Shrimal.",
  generator: "Next.js",
  keywords: [
    "Khushi Hearing Aid",
    "Khushi Enterprises",
    "hearing aid Indore",
    "hearing care",
    "health technology",
    "senior hearing support",
    "AI assistant Khushi",
  ],
  authors: [{ name: "Khushi Hearing Aid" }],
  creator: "Khushi Hearing Aid",
  publisher: "Khushi Hearing Aid",
  verification: {
    google: "TtgFljnD_UC9_N2hZf9eUiCewhP8MC2E-Sv0AtobidE",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} ${roboto.variable} ${openSans.variable}`}
    >
      <body className="font-body antialiased kh-shell">
        {/* Aggressive preload hero images immediately via script - runs before React */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                if (document.readyState === 'loading') {
                  document.addEventListener('DOMContentLoaded', preloadImages);
                } else {
                  preloadImages();
                }
                
                function preloadImages() {
                  const images = ['/hero/1.jpg', '/hero/2.jpg', '/hero/3.jpg'];
                  images.forEach((src, index) => {
                    // Preload link with high priority for first image
                    const link = document.createElement('link');
                    link.rel = 'preload';
                    link.as = 'image';
                    link.href = src;
                    if (index === 0) {
                      link.setAttribute('fetchpriority', 'high');
                    }
                    document.head.appendChild(link);
                    
                    // Force immediate loading with Image object
                    const img = new Image();
                    img.loading = 'eager';
                    img.decoding = 'async';
                    if (index === 0) {
                      img.fetchPriority = 'high';
                    }
                    img.src = src;
                  });
                }
              })();
            `,
          }}
        />
        <ToastProvider>
          <AuthProvider>
            {children}
            <WhatsAppChat whatsappNumber="919300017002" email="info@khushihearingaid.com" />
          </AuthProvider>
          <Toaster />
        </ToastProvider>
      </body>
    </html>
  )
}

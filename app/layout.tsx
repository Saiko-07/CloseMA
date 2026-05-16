import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export const metadata: Metadata = {
  title: "Close MA - Internship Hiring | Digital Marketing & Content Creation",
  description: "Join Close MA's revolutionary internship program. Gain hands-on experience in digital marketing, script writing, video editing, 2D/3D rendering, and more. Perfect for Gen Z Indian university students passionate about creative careers.",
  generator: "Close MA",
  keywords: "internship, digital marketing, content creation, video editing, photography, India, Gen Z",
  metadataBase: new URL("https://closema.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Close MA - Internship Opportunities",
    description: "Shape your creative future with Close MA. Join our dynamic team and grow with like-minded peers.",
    url: "https://closema.com",
    siteName: "Close MA",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Close MA - Internship Hiring",
    description: "Shape your creative future with Close MA. Apply now for our summer/fall internship program.",
  },
  icons: {
    icon: "/favicon.ico",
  },
}

import { ThemeProvider } from "@/components/theme-provider"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background scroll-smooth" suppressHydrationWarning>
      <body className="font-sans antialiased bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Close MA",
              "url": "https://closema.com",
              "logo": "https://closema.com/logo.png",
              "sameAs": [
                "https://instagram.com/closema.needsintern",
                "https://linkedin.com/company/closema"
              ],
              "description": "A creative agency specializing in organic growth and human-first marketing."
            }),
          }}
        />
      </body>
    </html>
  )
}

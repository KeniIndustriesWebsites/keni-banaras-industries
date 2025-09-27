import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Banaras Industries - Premium Packaging Solutions",
  description:
    "Leading packaging company in Varanasi providing innovative and sustainable packaging solutions for businesses across industries.",
  keywords: "packaging, Varanasi, industrial packaging, custom packaging, sustainable packaging",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} antialiased`}>
      <body className="font-sans bg-background text-foreground">
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,_color-mix(in_srgb,_var(--accent)_35%,_transparent)_0%,_transparent_55%),_radial-gradient(circle_at_bottom,_color-mix(in_srgb,_var(--secondary)_28%,_transparent)_0%,_transparent_60%)]" aria-hidden="true" />
        <Navigation />
        <main className="relative min-h-screen bg-gradient-to-b from-background via-background/70 to-secondary/15">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

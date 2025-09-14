import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Suspense } from "react" // Import Suspense

export const metadata: Metadata = {
  title: "InsureEd - Student Micro-Insurance",
  description: "Affordable micro-insurance plans designed for students",
  generator: "v0.app",
  manifest: "/manifest.json", // Added PWA manifest
  themeColor: "#164e63",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          {" "}
          {/* Wrap children in Suspense */}
          {children}
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}

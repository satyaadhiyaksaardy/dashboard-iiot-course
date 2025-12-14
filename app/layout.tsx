import type React from "react"
import type { Metadata } from "next"
import { Sora } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { Suspense } from "react"
import { AuthProvider } from "@/components/auth-provider"
import "./globals.css"

const sora = Sora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sora",
})

export const metadata: Metadata = {
  title: "HUSH - NICU Monitoring Dashboard",
  description: "Real-time monitoring dashboard for Neonatal Intensive Care Unit",
  generator: "v0.app",
  icons: {
    icon: '/logo-hush.svg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`font-sans ${sora.variable} ${GeistMono.variable}`} suppressHydrationWarning>
        <AuthProvider>
          <Suspense fallback={null}>{children}</Suspense>
        </AuthProvider>
      </body>
    </html>
  )
}

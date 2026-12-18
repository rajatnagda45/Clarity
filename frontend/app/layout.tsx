import type React from "react"
import type { Metadata, Viewport } from "next"
import { Plus_Jakarta_Sans, DM_Serif_Display, JetBrains_Mono } from "next/font/google"
import { Toaster } from "sonner"
import { GoogleAnalytics } from '@next/third-parties/google'
import { PHProvider } from "@/lib/analytics/PostHogProvider"
import { PostHogPageView } from "@/lib/analytics/PostHogPageView"
import { Suspense } from "react"

import "./globals.css"
import { ThemeProvider } from "@/components/ui/theme-provider"
import { SessionRefreshProvider } from "@/components/session-refresh-provider"

// Primary sans-serif font for body text and UI
// Font fallback chain ensures text visibility during load
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap", // Ensure text is visible during font load
  fallback: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
})

// Display serif font for headlines and emphasis
// Georgia provides a good fallback for the display font
const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap", // Ensure text is visible during font load
  fallback: ["Georgia", "Times New Roman", "serif"],
})

// Monospace font for code and technical content
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap", // Ensure text is visible during font load
  fallback: ["Consolas", "Monaco", "Courier New", "monospace"],
})

export const metadata: Metadata = {
  title: {
    default: "Clarity | AI Research Workspace",
    template: "%s | Clarity",
  },
  description: "Clarity brings your sources together in one AI research notebook. Ask questions, check citations, and create mind maps and study tools.",
  keywords: ["AI", "research", "documents", "insights", "analysis", "knowledge", "AI assistant", "document analysis", "research tool", "knowledge synthesis"],
  authors: [{ name: "Clarity" }],
  creator: "Clarity",
  publisher: "Clarity",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Clarity",
    title: "Clarity | AI Research Workspace",
    description: "Ask questions across your documents and follow cited answers back to their sources.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Clarity | AI Research Workspace",
    description: "Ask questions across your documents and follow cited answers back to their sources.",
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
}

export const viewport: Viewport = {
  themeColor: "#080d19",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${dmSerif.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans antialiased bg-background text-foreground">
        {/* Skip link for keyboard navigation - accessibility */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <PHProvider>
            <Suspense fallback={null}>
              <PostHogPageView />
            </Suspense>
            <SessionRefreshProvider>
              <main id="main-content">
                {children}
              </main>
            </SessionRefreshProvider>
            <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ""} />
          </PHProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}

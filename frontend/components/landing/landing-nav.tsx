"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react"
import { useTheme } from "next-themes"
import { Logo } from "@/components/logo"

const links = [
  ["#demo", "Demo"],
  ["#features", "Features"],
  ["#how-it-works", "How it works"],
  ["#showcase", "Product tour"],
  ["#pricing", "Pricing"],
]

export function LandingNav({ signedIn }: { signedIn: boolean }) {
  const [active, setActive] = useState("")
  const [menuOpen, setMenuOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const { resolvedTheme, setTheme } = useTheme()
  const light = resolvedTheme === "light"

  useEffect(() => {
    const sections = links.map(([href]) => document.getElementById(href.slice(1)))
    let frame = 0
    const update = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const marker = Math.min(window.innerHeight * 0.4, 300)
        const current = sections.findLast(section => section && section.getBoundingClientRect().top < marker)
        setActive(current?.id ?? "")
      })
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  const navigation = links.map(([href, label]) => (
    <a key={href} href={`/${href}`} aria-current={href === `#${active}` ? "location" : undefined} onClick={() => setMenuOpen(false)}>
      {label}
    </a>
  ))

  return (
    <header className="clarity-nav" onKeyDown={event => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false)
        toggle.current?.focus()
      }
    }}>
      <div className="clarity-container clarity-nav-inner">
        <Link href="/" className="clarity-wordmark" aria-label="Clarity home">
          <Logo className="size-9" />
          Clarity
        </Link>
        <nav className="clarity-desktop-links" aria-label="Main navigation">
          {navigation}
        </nav>
        <div className="clarity-nav-actions">
          <button type="button" className="clarity-icon-button clarity-theme" aria-label="Toggle light and dark theme" onClick={() => setTheme(light ? "dark" : "light")}>
            <Moon className="clarity-moon" size={17} aria-hidden="true" />
            <Sun className="clarity-sun" size={17} aria-hidden="true" />
          </button>
          {!signedIn && <Link className="clarity-sign-in" href="/auth/login">Sign in</Link>}
          <Link className="clarity-button clarity-button-primary clarity-nav-cta" href={signedIn ? "/home" : "/auth/sign-up"}>
            {signedIn ? "Open workspace" : "Get started"} <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <button ref={toggle} type="button" className="clarity-icon-button clarity-menu-toggle" onClick={() => setMenuOpen(open => !open)} aria-controls="clarity-mobile-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Open menu"}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      <nav id="clarity-mobile-navigation" aria-label="Mobile navigation" className="clarity-mobile-links" hidden={!menuOpen}>
        {navigation}
        {!signedIn && <Link href="/auth/login">Sign in</Link>}
      </nav>
    </header>
  )
}

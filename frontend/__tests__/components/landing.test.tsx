import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { LandingNav } from "@/components/landing/landing-nav"
import { LandingShowcase } from "@/components/landing/landing-showcase"

describe("Clarity landing page", () => {
  it("opens and dismisses the mobile navigation without changing the signup route", async () => {
    const user = userEvent.setup()
    render(<LandingNav signedIn={false} />)
    const menu = screen.getByRole("button", { name: "Open menu" })

    await user.click(menu)
    expect(menu).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible()
    expect(screen.getByRole("link", { name: "Get started" })).toHaveAttribute("href", "/auth/sign-up")

    await user.keyboard("{Escape}")
    expect(menu).toHaveFocus()
    expect(menu).toHaveAttribute("aria-expanded", "false")
  })

  it("uses the existing workspace route for signed-in visitors", () => {
    render(<LandingNav signedIn />)
    expect(screen.getByRole("link", { name: "Open workspace" })).toHaveAttribute("href", "/home")
    expect(screen.queryByRole("link", { name: "Sign in" })).not.toBeInTheDocument()
  })

  it("lets visitors explore the example notebook with the keyboard", async () => {
    const user = userEvent.setup()
    render(<LandingShowcase />)
    await user.tab()
    expect(screen.getByRole("tab", { name: "Cited chat" })).toHaveFocus()

    await user.keyboard("{ArrowRight}")
    expect(await screen.findByRole("tabpanel", { name: "Mind map" })).toHaveTextContent("Urban canopy")

    await user.keyboard("{ArrowRight}")
    expect(await screen.findByRole("tabpanel", { name: "Flashcards" })).toHaveTextContent("What is canopy cover?")
  })
})

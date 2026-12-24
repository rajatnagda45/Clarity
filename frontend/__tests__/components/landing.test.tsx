import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { LandingNav } from "@/components/landing/landing-nav"
import { LandingDemo } from "@/components/landing/landing-sections"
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

  it("opens the YouTube demo in a dialog and removes the player when dismissed", async () => {
    const user = userEvent.setup()
    render(<LandingDemo />)
    expect(screen.getByRole("link", { name: "Watch the video on YouTube" })).toHaveAttribute(
      "href",
      "https://youtu.be/uK0YnGpV5z8?si=-R5uoAkP3t2Yi8yn",
    )

    await user.click(screen.getByRole("button", { name: "Cited chat" }))
    expect(screen.getByRole("heading", { name: "Ask and check the answer" })).toBeVisible()

    const trigger = screen.getByRole("button", { name: "Play walkthrough" })
    expect(screen.queryByTitle("Clarity demo video")).not.toBeInTheDocument()
    await user.click(trigger)
    expect(screen.getByRole("dialog", { name: "Clarity walkthrough" })).toBeVisible()
    expect(screen.getByTitle("Clarity demo video")).toHaveAttribute(
      "src",
      "https://www.youtube-nocookie.com/embed/uK0YnGpV5z8?autoplay=1&playsinline=1",
    )

    await user.keyboard("{Escape}")
    expect(screen.queryByTitle("Clarity demo video")).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
    expect(screen.getByRole("heading", { name: "Ask and check the answer" })).toBeVisible()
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

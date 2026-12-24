import { act, render, screen } from "@testing-library/react"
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

  it("plays, pauses, and navigates the on-site walkthrough while keeping the YouTube link", async () => {
    jest.useFakeTimers()
    try {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
      render(<LandingDemo />)
      expect(screen.getByRole("link", { name: "Watch the video on YouTube" })).toHaveAttribute(
        "href",
        "https://youtu.be/uK0YnGpV5z8?si=-R5uoAkP3t2Yi8yn",
      )

      expect(screen.getByRole("heading", { name: "Collect your research" })).toBeVisible()
      await user.click(screen.getByRole("button", { name: "Play walkthrough" }))
      act(() => jest.advanceTimersByTime(6000))
      expect(screen.getByRole("heading", { name: "Ask and check the answer" })).toBeVisible()

      await user.click(screen.getByRole("button", { name: "Pause" }))
      act(() => jest.advanceTimersByTime(6000))
      expect(screen.getByRole("button", { name: "Cited chat" })).toHaveAttribute("aria-current", "step")

      await user.click(screen.getByRole("button", { name: "Studio" }))
      expect(screen.getByRole("heading", { name: "Connect the ideas" })).toBeVisible()
      await user.click(screen.getByRole("button", { name: "Replay" }))
      expect(screen.getByRole("heading", { name: "Collect your research" })).toBeVisible()
    } finally {
      jest.useRealTimers()
    }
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

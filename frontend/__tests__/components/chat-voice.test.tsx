import { fireEvent, render, screen } from "@testing-library/react"
import { ChatPanel } from "@/components/chat-panel"

jest.mock("react-markdown", () => () => null)
jest.mock("remark-gfm", () => () => null)
jest.mock("rehype-sanitize", () => () => null)
jest.mock("@/components/citation-preview", () => ({
  CitationPreview: () => null,
  CitationFooter: () => null,
  CitationSheet: () => null,
}))
jest.mock("@/hooks/use-suggested-questions", () => ({
  useSuggestedQuestions: () => ({
    questions: [],
    conversationQuestions: [],
    refresh: jest.fn(),
    refreshFromConversation: jest.fn(),
  }),
}))

test("a denied microphone leaves chat usable without logging a console error", () => {
  class DeniedRecognition {
    onerror?: (event: { error: string }) => void
    start() { this.onerror?.({ error: "not-allowed" }) }
    abort() {}
  }
  const originalConstructor = Object.getOwnPropertyDescriptor(window, "SpeechRecognition")
  const originalContext = Object.getOwnPropertyDescriptor(window, "isSecureContext")
  const originalMatchMedia = Object.getOwnPropertyDescriptor(window, "matchMedia")
  const originalScroll = Object.getOwnPropertyDescriptor(Element.prototype, "scrollIntoView")
  Object.defineProperty(window, "SpeechRecognition", { configurable: true, value: DeniedRecognition })
  Object.defineProperty(window, "isSecureContext", { configurable: true, value: true })
  Object.defineProperty(window, "matchMedia", { configurable: true, value: () => ({ matches: false }) })
  Object.defineProperty(Element.prototype, "scrollIntoView", { configurable: true, value: jest.fn() })
  const consoleError = jest.spyOn(console, "error").mockImplementation(() => {})
  try {
    const onSendMessage = jest.fn()
    render(<ChatPanel messages={[]} sourceCount={0} notebookId={null} onSendMessage={onSendMessage} />)
    fireEvent.click(screen.getByRole("button", { name: "Voice input" }))
    expect(screen.getByRole("status")).toHaveTextContent("Microphone access is blocked")
    expect(screen.getByRole("button", { name: "Voice input" })).toHaveAttribute("aria-pressed", "false")
    const input = screen.getByPlaceholderText("Start typing...")
    fireEvent.change(input, { target: { value: "Typed message" } })
    fireEvent.submit(input.closest("form")!)
    expect(onSendMessage).toHaveBeenCalledWith("Typed message")
    expect(consoleError).not.toHaveBeenCalled()
  } finally {
    consoleError.mockRestore()
    for (const [object, key, descriptor] of [
      [window, "SpeechRecognition", originalConstructor],
      [window, "isSecureContext", originalContext],
      [window, "matchMedia", originalMatchMedia],
      [Element.prototype, "scrollIntoView", originalScroll],
    ] as const) {
      if (descriptor) Object.defineProperty(object, key, descriptor)
      else Reflect.deleteProperty(object, key)
    }
  }
})

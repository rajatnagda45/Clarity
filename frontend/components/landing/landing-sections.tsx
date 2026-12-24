import Link from "next/link"
import { ArrowRight, ArrowUpRight, AudioLines, BookOpen, Check, ChevronDown, Cloud, FileSearch, FolderOpen, Github, Layers3, Link2, MessageSquare, Network, Play, Server, Upload, Workflow } from "lucide-react"
import { Logo } from "@/components/logo"
import { MapPreview, SourceList, WorkspacePreview } from "./workspace-preview"

const repository = "https://github.com/rajatnagda45/Clarity"
const demoUrl = "https://youtu.be/uK0YnGpV5z8?si=-R5uoAkP3t2Yi8yn"

export function LandingHero({ workspaceHref }: { workspaceHref: string }) {
  return (
    <section id="landing-content" tabIndex={-1} className="clarity-hero" aria-labelledby="clarity-headline">
      <div className="clarity-container clarity-hero-layout">
        <div className="clarity-hero-copy">
          <p className="clarity-badge"><span /> Research notebooks</p>
          <h1 id="clarity-headline">Ask your sources.<em>Follow the evidence.</em></h1>
          <p className="clarity-hero-description">Bring papers, notes, and links into one notebook. Ask questions across your sources, check the cited passages, and turn what you learn into something you can use.</p>
          <div className="clarity-hero-actions">
            <Link className="clarity-button clarity-button-primary" href={workspaceHref}>{workspaceHref === "/home" ? "Open workspace" : "Get started"} <ArrowRight size={17} /></Link>
            <a className="clarity-button clarity-button-secondary" href="#demo"><Play size={15} aria-hidden="true" /> Watch the demo</a>
          </div>
        </div>
        <div className="clarity-hero-visual">
          <WorkspacePreview />
        </div>
      </div>
      <div className="clarity-container">
        <ul className="clarity-value-strip">
          <li><FolderOpen size={20} /><span>Multiple sources, one notebook</span></li>
          <li><Link2 size={20} /><span>Answers with source citations</span></li>
          <li><Network size={20} /><span>Mind maps and study tools</span></li>
        </ul>
      </div>
    </section>
  )
}

export function LandingDemo() {
  return (
    <section id="demo" className="clarity-container clarity-section clarity-demo" aria-labelledby="clarity-demo-title">
      <div className="clarity-demo-copy">
        <p className="clarity-kicker">Product demo</p>
        <h2 id="clarity-demo-title">See Clarity in action.</h2>
        <p className="clarity-section-intro">See how Clarity brings sources, cited answers, and Studio tools together in one research notebook.</p>
        <a className="clarity-text-link" href="#showcase">Try the interactive notebook <ArrowRight size={15} aria-hidden="true" /></a>
      </div>
      <a className="clarity-demo-card" href={demoUrl} target="_blank" rel="noopener noreferrer">
        <div className="clarity-demo-art" aria-hidden="true">
          <div className="clarity-demo-flow">
            <span><FolderOpen size={21} /> Sources</span>
            <span><Network size={21} /> Studio</span>
          </div>
          <span className="clarity-demo-play"><Play size={27} fill="currentColor" /></span>
        </div>
        <div className="clarity-demo-caption">
          <div><strong>Clarity walkthrough</strong><span>Watch on YouTube <span className="sr-only">(opens in a new tab)</span></span></div>
          <ArrowUpRight size={20} aria-hidden="true" />
        </div>
      </a>
    </section>
  )
}

export function LandingFeatures() {
  return (
    <section id="features" className="clarity-section clarity-container">
      <p className="clarity-kicker">Features</p>
      <h2>From cited answers to connected ideas.</h2>
      <p className="clarity-section-intro">Keep the material you read and the work it leads to in the same notebook.</p>
      <div className="clarity-feature-grid">
        <article className="clarity-card clarity-feature-chat">
          <span className="clarity-feature-icon"><MessageSquare size={21} /></span>
          <h3>Ask across your documents</h3>
          <p>Pull out findings, compare passages, or ask a follow-up. Open an answer’s citations to check the original context.</p>
          <div className="clarity-feature-message">
            <span>What do the field notes and survey agree on?</span>
            <div><Link2 size={15} /> Field notes.pdf <b>p. 4</b></div>
            <div><Link2 size={15} /> Survey results.pdf <b>p. 2</b></div>
          </div>
        </article>
        <article className="clarity-card clarity-feature-sources">
          <span className="clarity-feature-icon"><Upload size={21} /></span>
          <h3>Bring your sources together</h3>
          <p>Add PDFs, Word files, text, and supported URLs. Keep related material together and choose which sources to ask about.</p>
          <div className="clarity-feature-files"><SourceList /></div>
        </article>
        <article className="clarity-card clarity-feature-map">
          <span className="clarity-feature-icon"><Network size={21} /></span>
          <h3>Map the main ideas</h3>
          <p>Explore expandable branches and download a mind map to use elsewhere.</p>
          <MapPreview />
        </article>
        <article className="clarity-card clarity-feature-study">
          <span className="clarity-feature-icon"><Layers3 size={21} /></span>
          <h3>Review what you’ve read</h3>
          <p>Turn source material into flashcards and quizzes. Audio overviews are available when text-to-speech is configured.</p>
          <ul className="clarity-studio-tools">
            <li><Layers3 size={16} /> Flashcards</li><li><FileSearch size={16} /> Quiz</li><li><AudioLines size={16} /> Audio overview</li>
          </ul>
        </article>
      </div>
    </section>
  )
}

const steps = [
  { title: "Collect your sources", detail: "Create a notebook and add relevant files, pasted text, or supported links.", icon: Upload },
  { title: "Ask and verify", detail: "Question the material and open citations to read the supporting passages.", icon: FileSearch },
  { title: "Keep what you find", detail: "Save an answer to a note or use Studio to make a mind map, flashcards, or a quiz.", icon: Workflow },
]

export function LandingWorkflow() {
  return (
    <section id="how-it-works" className="clarity-section clarity-container clarity-workflow">
      <p className="clarity-kicker">How it works</p>
      <h2>From sources to something you can use.</h2>
      <ol className="clarity-steps">
        {steps.map(({ title, detail, icon: Icon }, index) => (
          <li key={title}>
            <div className="clarity-step-marker"><Icon size={21} aria-hidden="true" /><span>0{index + 1}</span></div>
            <h3>{title}</h3><p>{detail}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

const useCases = [
  { title: "Compare research papers", detail: "Put related papers side by side and ask where their methods or conclusions differ.", icon: BookOpen },
  { title: "Study from your own material", detail: "Build a review deck from your lecture notes and quiz yourself before an exam.", icon: Layers3 },
  { title: "Make sense of project files", detail: "Collect briefs and notes, then save useful answers alongside the original material.", icon: FolderOpen },
]

export function LandingUseCases() {
  return (
    <section id="why-clarity" className="clarity-section clarity-container clarity-use-cases">
      <div>
        <p className="clarity-kicker">Why Clarity</p>
        <h2>Spend less time retracing your steps.</h2>
        <p className="clarity-section-intro">Keep the question, the answer, and the supporting material together. You can check a claim while its context is still fresh.</p>
      </div>
      <ul>
        {useCases.map(({ title, detail, icon: Icon }) => (
          <li key={title}><Icon size={22} aria-hidden="true" /><div><h3>{title}</h3><p>{detail}</p></div></li>
        ))}
      </ul>
    </section>
  )
}

export function LandingPricing({ workspaceHref }: { workspaceHref: string }) {
  return (
    <section id="pricing" className="clarity-section clarity-container">
      <p className="clarity-kicker">Pricing</p>
      <h2>Choose how to run Clarity.</h2>
      <div className="clarity-pricing">
        <article className="clarity-card">
          <h3><Server size={21} /> Self-hosted</h3>
          <p className="clarity-price">Free <small>open-source software</small></p>
          <p>Run Clarity on your own infrastructure. Hosting and AI provider charges may apply.</p>
          <ul><li><Check size={16} /> Run the web app and API locally</li><li><Check size={16} /> Configure your own services</li></ul>
          <a className="clarity-button clarity-button-secondary" href={repository}>View on GitHub <ArrowUpRight size={16} /></a>
        </article>
        <article className="clarity-card clarity-price-cloud">
          <h3><Cloud size={21} /> Cloud Pro</h3>
          <p className="clarity-price">$20<small>/ month listed price</small></p>
          <p>Use the hosted workspace through the existing account signup. Online checkout is currently unavailable.</p>
          <ul><li><Check size={16} /> Browser-based notebooks</li><li><Check size={16} /> Cited chat and Studio tools</li></ul>
          <Link className="clarity-button clarity-button-primary" href={workspaceHref}>{workspaceHref === "/home" ? "Open workspace" : "Create an account"} <ArrowRight size={16} /></Link>
        </article>
      </div>
    </section>
  )
}

const faqs = [
  ["What can I add to a notebook?", "Common sources include PDFs, Word files, Markdown, plain text, and supported web or YouTube links. Link ingestion depends on the source being accessible."],
  ["Can I check where an answer came from?", "When Clarity returns citations, open them to see the referenced source and supporting passage. Page references are included when available."],
  ["Can I listen to my sources?", "Studio can generate audio overviews when the deployment has a text-to-speech provider configured. You can also generate mind maps, flashcards, and quizzes."],
  ["Can I host Clarity myself?", "Yes. The setup guide covers the frontend, API, database, and provider credentials you’ll need."],
]

export function LandingFAQ() {
  return (
    <section id="faq" className="clarity-section clarity-container clarity-faq">
      <div><p className="clarity-kicker">FAQ</p><h2>Good to know.</h2><Link className="clarity-text-link" href="/docs">Read the docs <ArrowUpRight size={15} /></Link></div>
      <div className="clarity-questions">
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}<ChevronDown size={19} aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function LandingCTA({ workspaceHref }: { workspaceHref: string }) {
  return (
    <section className="clarity-container clarity-cta-wrap">
      <div className="clarity-cta">
        <Logo className="size-12" />
        <h2>Start with a document and a question.</h2>
        <p>Build a notebook around what you’re trying to understand.</p>
        <Link className="clarity-button clarity-button-primary" href={workspaceHref}>{workspaceHref === "/home" ? "Open workspace" : "Get started"} <ArrowRight size={17} /></Link>
      </div>
    </section>
  )
}

const footerGroups = [
  { title: "Product", links: [["Demo", "#demo"], ["Features", "#features"], ["Product tour", "#showcase"], ["Pricing", "#pricing"]] },
  { title: "Resources", links: [["Documentation", "/docs"], ["Quick start", "/docs/quick-start"], ["FAQ", "#faq"]] },
  { title: "Legal", links: [["Privacy Policy", "/privacy"], ["Terms of Service", "/tos"], ["Third-party terms", `${repository}/blob/main/docs/third-party-terms.md`]] },
]

export function LandingFooter() {
  return (
    <footer className="clarity-footer">
      <div className="clarity-container">
        <div className="clarity-footer-grid">
          <div>
            <Link className="clarity-wordmark" href="/"><Logo className="size-9" /> Clarity</Link>
            <p>An open-source workspace for reading and understanding your sources.</p>
            <div className="clarity-socials">
              <a href={repository} aria-label="GitHub"><Github size={18} /></a>
              <a href={`${repository}/issues`} aria-label="Report an issue"><MessageSquare size={18} /></a>
            </div>
          </div>
          {footerGroups.map(group => (
            <nav key={group.title} aria-label={group.title}>
              <h3>{group.title}</h3>
              {group.links.map(([label, href]) => <Link key={href} href={href.startsWith("#") ? `/${href}` : href}>{label}</Link>)}
            </nav>
          ))}
        </div>
        <div className="clarity-footer-bottom">
          <small>© {new Date().getFullYear()} Clarity</small>
          <a href="https://x.com/RajatNagda" target="_blank" rel="noopener noreferrer">@RajatNagda on X <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  )
}

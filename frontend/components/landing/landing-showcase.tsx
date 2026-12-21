"use client"

import * as Tabs from "@radix-ui/react-tabs"
import { ArrowUpRight, FileText, Layers3, MessageSquare, Network } from "lucide-react"
import { MapPreview } from "./workspace-preview"

const tabs = [
  { id: "chat", name: "Cited chat", icon: MessageSquare },
  { id: "map", name: "Mind map", icon: Network },
  { id: "cards", name: "Flashcards", icon: Layers3 },
]

export function LandingShowcase() {
  return (
    <section id="showcase" className="clarity-section clarity-showcase">
      <div className="clarity-container">
        <p className="clarity-kicker">Product tour</p>
        <h2>Follow an idea deeper.</h2>
        <p className="clarity-section-intro">Explore an example notebook to see what you can do with the same set of sources.</p>
        <Tabs.Root defaultValue="chat" className="clarity-tour">
          <Tabs.List aria-label="Notebook preview" className="clarity-tour-tabs">
            {tabs.map(({ id, name, icon: Icon }) => (
              <Tabs.Trigger value={id} key={id}><Icon size={17} aria-hidden="true" /> {name}</Tabs.Trigger>
            ))}
          </Tabs.List>
          <Tabs.Content value="chat" className="clarity-tour-panel">
            <div>
              <h3>Trace an answer back to the evidence.</h3>
              <p>Ask a question in your own words, then follow the citation to the passage that supports the answer.</p>
            </div>
            <div className="clarity-tour-example">
              <strong>Which surfaces stayed coolest?</strong>
              <p>In the sample field notes, shaded walking paths stayed cooler than exposed pavement during afternoon measurements. <span className="clarity-reference">1</span></p>
              <details className="clarity-tour-citation">
                <summary><FileText size={16} /> Field notes.pdf · page 4 <ArrowUpRight size={14} /></summary>
                <blockquote>“The lowest afternoon surface readings were recorded on paths shaded throughout the observation window.”</blockquote>
              </details>
            </div>
          </Tabs.Content>
          <Tabs.Content value="map" className="clarity-tour-panel">
            <div>
              <h3>See the topics that connect your sources.</h3>
              <p>Open a branch in Studio to explore subtopics, or export the mind map as a PNG.</p>
            </div>
            <div className="clarity-tour-example"><MapPreview /></div>
          </Tabs.Content>
          <Tabs.Content value="cards" className="clarity-tour-panel">
            <div>
              <h3>Make the important ideas easier to review.</h3>
              <p>Generate flashcards and quizzes using the material already in your notebook.</p>
            </div>
            <div className="clarity-tour-example">
              <strong>What is canopy cover?</strong>
              <details className="clarity-tour-citation">
                <summary>Show answer <ArrowUpRight size={14} /></summary>
                <p>The proportion of ground covered by the crowns of trees when viewed from above.</p>
              </details>
            </div>
          </Tabs.Content>
        </Tabs.Root>
      </div>
    </section>
  )
}

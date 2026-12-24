"use client"

import { useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { ArrowUpRight, FileText, Play, X } from "lucide-react"
import { MapPreview, SourceList } from "./workspace-preview"

const scenes = [
  {
    label: "Sources",
    title: "Collect your research",
    detail: "Add the files and links you want to work with in one notebook.",
    example: <SourceList />,
  },
  {
    label: "Cited chat",
    title: "Ask and check the answer",
    detail: "Ask which surfaces stayed coolest and follow the citation to the field notes.",
    example: (
      <div className="clarity-tour-example">
        <strong>Shaded paths stayed coolest. <span className="clarity-reference">1</span></strong>
        <details className="clarity-tour-citation">
          <summary><FileText size={16} aria-hidden="true" /> Field notes.pdf · page 4</summary>
          <blockquote>“The lowest afternoon surface readings were recorded on paths shaded throughout the observation window.”</blockquote>
        </details>
      </div>
    ),
  },
  {
    label: "Studio",
    title: "Connect the ideas",
    detail: "Create a mind map from the same sources and explore the topics it surfaces.",
    example: <MapPreview />,
  },
]

export function LandingWalkthrough({ videoId, watchUrl }: { videoId: string; watchUrl: string }) {
  const [step, setStep] = useState(0)
  const scene = scenes[step]

  return (
    <div className="clarity-demo-card" role="group" aria-label="Clarity walkthrough">
      <div id="clarity-demo-scene" className="clarity-demo-scene" aria-live="polite">
        <div>
          <h3>{scene.title}</h3>
          <p>{scene.detail}</p>
        </div>
        {scene.example}
      </div>
      <div className="clarity-demo-controls">
        <Dialog.Root>
          <Dialog.Trigger type="button" className="clarity-button clarity-button-primary">
            <Play size={16} aria-hidden="true" /> Play walkthrough
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="clarity-video-overlay" />
            <Dialog.Content className="clarity-video-dialog" aria-describedby={undefined}>
              <div className="clarity-video-bar">
                <Dialog.Title>Clarity walkthrough</Dialog.Title>
                <Dialog.Close className="clarity-video-close" aria-label="Close walkthrough">
                  <X size={22} aria-hidden="true" />
                </Dialog.Close>
              </div>
              <iframe
                className="clarity-video-frame"
                src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1`}
                title="Clarity demo video"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <a className="clarity-video-fallback" href={watchUrl} target="_blank" rel="noopener noreferrer">
                Open on YouTube <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
        <div className="clarity-demo-chapters" role="group" aria-label="Walkthrough chapters">
          {scenes.map(({ label }, index) => (
            <button
              type="button"
              key={label}
              aria-current={step === index ? "step" : undefined}
              aria-controls="clarity-demo-scene"
              onClick={() => setStep(index)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

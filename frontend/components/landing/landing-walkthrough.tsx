"use client"

import { useEffect, useState } from "react"
import { FileText, Pause, Play, RotateCcw } from "lucide-react"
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

export function LandingWalkthrough() {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const scene = scenes[step]
  const atEnd = step === scenes.length - 1

  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => {
      if (atEnd) setPlaying(false)
      else setStep(current => current + 1)
    }, 6000)
    return () => window.clearTimeout(timer)
  }, [atEnd, playing, step])

  const PlaybackIcon = playing ? Pause : atEnd ? RotateCcw : Play

  return (
    <div className="clarity-demo-card" role="group" aria-label="Clarity walkthrough">
      <div id="clarity-demo-scene" className="clarity-demo-scene" aria-live={playing ? "off" : "polite"}>
        <div>
          <h3>{scene.title}</h3>
          <p>{scene.detail}</p>
        </div>
        {scene.example}
      </div>
      <div className="clarity-demo-controls">
        <button
          type="button"
          className="clarity-button clarity-button-primary"
          aria-controls="clarity-demo-scene"
          onClick={() => {
            if (!playing && atEnd) setStep(0)
            setPlaying(!playing)
          }}
        >
          <PlaybackIcon size={16} aria-hidden="true" />
          {playing ? "Pause" : atEnd ? "Replay" : "Play walkthrough"}
        </button>
        <div className="clarity-demo-chapters" role="group" aria-label="Walkthrough chapters">
          {scenes.map(({ label }, index) => (
            <button
              type="button"
              key={label}
              aria-current={step === index ? "step" : undefined}
              aria-controls="clarity-demo-scene"
              onClick={() => {
                setPlaying(false)
                setStep(index)
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

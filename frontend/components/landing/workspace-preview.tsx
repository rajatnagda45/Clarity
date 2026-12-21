import { AudioLines, BookOpen, CircleHelp, FileText, Layers3, MessageSquare, Network, PanelLeft, Plus, Send, Sparkles } from "lucide-react"
import { Logo } from "@/components/logo"

const files = [
  { name: "Field notes.pdf", kind: "PDF" },
  { name: "Survey results.pdf", kind: "PDF" },
  { name: "Site observations.txt", kind: "TEXT" },
]

export function SourceList() {
  return (
    <ul className="clarity-preview-sources">
      {files.map(file => (
        <li key={file.name}>
          <span className="clarity-file-icon"><FileText size={14} /></span>
          <span><strong>{file.name}</strong><small>{file.kind}</small></span>
        </li>
      ))}
    </ul>
  )
}

const studioTools = [
  { icon: Network, label: "Mind map" },
  { icon: Layers3, label: "Flashcards" },
  { icon: CircleHelp, label: "Quiz" },
  { icon: AudioLines, label: "Audio" },
]

export function WorkspacePreview() {
  return (
    <div className="clarity-preview" aria-label="Example Clarity notebook">
      <div className="clarity-preview-top">
        <Logo className="size-6" />
        <span>Clarity <b>/</b> Urban canopy study</span>
        <span className="clarity-preview-label">Sample notebook</span>
      </div>
      <div className="clarity-preview-body">
        <div className="clarity-preview-sidebar">
          <p><PanelLeft size={13} /> Sources</p>
          <div className="clarity-mock-add"><Plus size={13} /> Add sources</div>
          <SourceList />
        </div>
        <div className="clarity-preview-chat">
          <p className="clarity-preview-heading"><MessageSquare size={14} /> Chat</p>
          <div className="clarity-mock-question">Where did tree cover make the most difference?</div>
          <div className="clarity-mock-answer">
            <span className="clarity-mock-avatar"><Sparkles size={14} /></span>
            <div>
              <strong>Shaded pedestrian routes</strong>
              <p>The largest temperature differences appeared on shaded routes during afternoon observations. <span className="clarity-reference">1</span></p>
              <div className="clarity-mock-citation"><FileText size={13} /> Field notes.pdf <span>p. 4</span></div>
            </div>
          </div>
          <div className="clarity-mock-input"><span>Ask your sources…</span><Send size={14} /></div>
        </div>
        <div className="clarity-preview-studio">
          <p><Sparkles size={13} /> Studio</p>
          {studioTools.map(({ icon: Icon, label }) => (
            <span className="clarity-mock-tool" key={label}><Icon size={14} /> {label}</span>
          ))}
        </div>
      </div>
      <div className="clarity-preview-bottom"><BookOpen size={13} /> 3 sources in this example</div>
    </div>
  )
}

export function MapPreview() {
  return (
    <div className="clarity-mini-map" aria-label="Illustrative mind map about the urban canopy">
      <span className="clarity-map-root"><Network size={15} /> Urban canopy</span>
      <div className="clarity-map-children">
        <span>Shade coverage</span><span>Surface temperature</span><span>Walking routes</span>
      </div>
    </div>
  )
}

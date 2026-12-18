import { ImageResponse } from "next/og"

export const alt = "Clarity, an open-source AI research workspace"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    (
      <div style={{
        display: "flex", width: "100%", height: "100%", alignItems: "center",
        backgroundColor: "#080d19", backgroundImage: "radial-gradient(ellipse at 90% 15%, #224b62, transparent 65%)",
        color: "#f4f7fc", padding: 76,
      }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 15, fontWeight: 700, fontSize: 35 }}>
            <svg width="52" height="52" viewBox="0 0 40 40">
              <rect x="1" y="1" width="38" height="38" rx="11" fill="#101e31" stroke="#29485a" />
              <path d="M28 11h-7.5a9 9 0 1 0 0 18H28M12 20h11" fill="none" stroke="#78e4ee" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" />
              <path d="m28 16 4 4-4 4-4-4z" fill="#a7b4ff" />
            </svg>
            Clarity
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 77, fontWeight: 700, lineHeight: 1.03, letterSpacing: -5 }}>
            <span>Less searching.</span>
            <span style={{ color: "#79dfeb" }}>More understanding.</span>
          </div>
          <div style={{ fontSize: 26, color: "#abb9cd" }}>Ask across your documents and follow answers back to the source.</div>
        </div>
      </div>
    ),
    size,
  )
}

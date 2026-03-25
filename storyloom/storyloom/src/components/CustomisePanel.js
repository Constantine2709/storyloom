import { THEMES, FONTS } from "../theme";

export default function CustomisePanel({ onClose, theme: t, themeKey, fontKey, onTheme, onFont, showAI, onToggleAI }) {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200, background: t.bg, display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "1rem 1.4rem", display: "flex", alignItems: "center", gap: "0.8rem", borderBottom: `1px solid ${t.border}` }}>
        <button onClick={onClose} style={{ background: "none", border: "none", fontSize: "1.1rem", color: t.muted, cursor: "pointer" }}>←</button>
        <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "1rem", fontWeight: 700, color: t.text }}>Customise</span>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "1.6rem" }}>
        <SectionHeader label="Appearance" color={t.accent1} />
        <SubLabel color={t.muted}>Theme</SubLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1.6rem" }}>
          {Object.entries(THEMES).map(([key, th]) => (
            <button key={key} onClick={() => onTheme(key)} style={{ display: "flex", alignItems: "center", gap: "0.8rem", padding: "0.7rem 1rem", borderRadius: "12px", border: `2px solid ${themeKey === key ? t.accent1 : t.border}`, background: themeKey === key ? t.tag : "transparent", cursor: "pointer", transition: "all 0.15s", width: "100%" }}>
              <div style={{ display: "flex", gap: "4px" }}>
                {[th.bg, th.accent1, th.accent2, th.text].map((c, i) => (
                  <div key={i} style={{ width: 15, height: 15, borderRadius: "50%", background: c, border: "1px solid rgba(0,0,0,0.08)" }} />
                ))}
              </div>
              <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.88rem", color: t.text, fontWeight: themeKey === key ? 700 : 400 }}>{th.name}</span>
              {themeKey === key && <span style={{ marginLeft: "auto", color: t.accent1, fontWeight: 700, fontSize: "0.9rem" }}>✓</span>}
            </button>
          ))}
        </div>

        <SubLabel color={t.muted}>Font Style</SubLabel>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "2rem" }}>
          {Object.entries(FONTS).map(([key, f]) => (
            <button key={key} onClick={() => onFont(key)} style={{ padding: "0.5rem 1.1rem", borderRadius: "20px", border: `2px solid ${fontKey === key ? t.accent2 : t.border}`, background: fontKey === key ? t.accent2 : "transparent", color: fontKey === key ? "#fff" : t.muted, cursor: "pointer", fontFamily: f.display, fontSize: "0.85rem", fontWeight: fontKey === key ? 700 : 400, transition: "all 0.15s" }}>
              {f.name}
            </button>
          ))}
        </div>

        <SectionHeader label="Feed Settings" color={t.accent2} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.9rem 0", borderBottom: `1px solid ${t.border}` }}>
          <div>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.88rem", color: t.text, fontWeight: 500 }}>Show AI-suggested stories</div>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.74rem", color: t.muted, marginTop: "0.15rem" }}>Human stories always appear first</div>
          </div>
          <Toggle on={showAI} onToggle={onToggleAI} accent={t.accent2} border={t.border} />
        </div>

        <div style={{ padding: "1.2rem 0", color: t.muted, fontFamily: "'Outfit', sans-serif", fontSize: "0.8rem", fontStyle: "italic", lineHeight: 1.6 }}>
          More UX options coming soon — genre defaults, reading speed, swipe sensitivity, and notification preferences.
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ label, color }) {
  return <div style={{ fontSize: "0.62rem", letterSpacing: "0.18em", textTransform: "uppercase", color, fontFamily: "'Outfit', sans-serif", fontWeight: 800, marginBottom: "0.9rem" }}>{label}</div>;
}

function SubLabel({ color, children }) {
  return <div style={{ fontSize: "0.7rem", color, fontFamily: "'Outfit', sans-serif", letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: "0.5rem" }}>{children}</div>;
}

function Toggle({ on, onToggle, accent, border }) {
  return (
    <button onClick={onToggle} style={{ width: 44, height: 24, borderRadius: "12px", background: on ? accent : border, border: "none", cursor: "pointer", position: "relative", transition: "background 0.2s", flexShrink: 0 }}>
      <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#fff", position: "absolute", top: 3, left: on ? 23 : 3, transition: "left 0.2s", boxShadow: "0 1px 4px rgba(0,0,0,0.18)" }} />
    </button>
  );
}

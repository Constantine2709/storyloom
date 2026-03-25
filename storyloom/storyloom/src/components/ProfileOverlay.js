import { PROFILES } from "../data/stories";

export default function ProfileOverlay({ authorId, stories, onClose, onSelect, theme: t, font }) {
  const profile = PROFILES[authorId] || { name: authorId, bio: "", stories: 0, followers: 0 };
  const authored = stories.filter(s => s.authorId === authorId);
  const palette = [t.accent1, t.accent2, "#e67e22", "#27ae60", "#8e44ad", "#e84393"];
  const bgColor = palette[authorId?.charCodeAt(0) % palette.length] || t.accent1;

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200, background: t.bg, display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "1rem 1.4rem", display: "flex", alignItems: "center", gap: "0.8rem", borderBottom: `1px solid ${t.border}` }}>
        <button onClick={onClose} style={{ background: "none", border: "none", fontSize: "1.1rem", color: t.muted, cursor: "pointer" }}>←</button>
        <span style={{ fontFamily: font.display, fontSize: "1.1rem", fontWeight: 700, color: t.text }}>Profile</span>
      </div>

      <div style={{ flex: 1, overflowY: "auto" }}>
        {/* Banner */}
        <div style={{ height: 80, background: `linear-gradient(135deg, ${t.accent1}44, ${t.accent2}44)` }} />
        <div style={{ padding: "0 1.6rem 1.6rem", borderBottom: `1px solid ${t.border}`, marginTop: -28 }}>
          <div style={{ width: 56, height: 56, borderRadius: "50%", background: bgColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700, border: `3px solid ${t.bg}`, fontFamily: "'Outfit', sans-serif", marginBottom: "0.8rem" }}>
            {authorId === "ai" ? "✦" : profile.name[0]}
          </div>
          <div style={{ fontFamily: font.display, fontSize: "1.3rem", fontWeight: 700, color: t.text, marginBottom: "0.25rem" }}>{profile.name}</div>
          <div style={{ fontSize: "0.82rem", color: t.muted, fontFamily: "'Outfit', sans-serif", marginBottom: "1rem" }}>{profile.bio}</div>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {[["Stories", authored.length || profile.stories], ["Followers", profile.followers]].map(([label, val]) => (
              <div key={label}>
                <div style={{ fontFamily: font.display, fontSize: "1.5rem", fontWeight: 700, color: t.text, lineHeight: 1 }}>{val}</div>
                <div style={{ fontSize: "0.68rem", color: t.muted, fontFamily: "'Outfit', sans-serif", textTransform: "uppercase", letterSpacing: "0.1em", marginTop: "0.2rem" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ padding: "0.5rem 0" }}>
          {authored.length === 0 && (
            <div style={{ padding: "2.5rem", textAlign: "center", color: t.muted, fontFamily: "'Outfit', sans-serif", fontSize: "0.88rem" }}>No stories yet.</div>
          )}
          {authored.map(s => (
            <div key={s.id} onClick={() => onSelect(s)}
              style={{ padding: "1rem 1.6rem", borderBottom: `1px solid ${t.border}`, cursor: "pointer", transition: "background 0.12s" }}
              onMouseEnter={e => e.currentTarget.style.background = t.border}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >
              <div style={{ fontFamily: font.display, fontWeight: 700, fontSize: "1rem", color: t.text, marginBottom: "0.2rem" }}>{s.title}</div>
              <div style={{ fontSize: "0.76rem", color: t.muted, fontFamily: "'Outfit', sans-serif" }}>{s.genre}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

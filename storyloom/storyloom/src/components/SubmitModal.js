import { useState } from "react";
import { GENRES } from "../data/stories";

export default function SubmitModal({ onClose, onSubmit, theme: t, font }) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [genre, setGenre] = useState("Flash Fiction");

  const input = {
    width: "100%", boxSizing: "border-box",
    border: `1.5px solid ${t.border}`, borderRadius: "10px",
    padding: "0.7rem 0.95rem", fontSize: "0.95rem",
    fontFamily: "'Outfit', sans-serif", outline: "none",
    color: t.text, background: t.surface,
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 300, background: "rgba(0,0,0,0.3)", backdropFilter: "blur(6px)", display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
      <div style={{ background: t.surface, borderRadius: "20px 20px 0 0", padding: "1.8rem 1.5rem 2.2rem", width: "100%", maxWidth: "520px", boxShadow: "0 -4px 40px rgba(0,0,0,0.14)", maxHeight: "88vh", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.4rem" }}>
          <h3 style={{ margin: 0, fontFamily: font.display, fontSize: "1.35rem", color: t.text }}>Write a story</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: "1.4rem", cursor: "pointer", color: t.muted, lineHeight: 1 }}>×</button>
        </div>

        {[
          { label: "Title", el: <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Give it a name…" style={input} /> },
          { label: "Genre", el: <select value={genre} onChange={e => setGenre(e.target.value)} style={{ ...input, background: t.surface }}>{GENRES.filter(g => g !== "All").map(g => <option key={g}>{g}</option>)}</select> },
        ].map(({ label, el }) => (
          <div key={label} style={{ marginBottom: "0.9rem" }}>
            <div style={{ fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase", color: t.muted, fontFamily: "'Outfit', sans-serif", marginBottom: "0.4rem" }}>{label}</div>
            {el}
          </div>
        ))}

        <div style={{ marginBottom: "1.4rem" }}>
          <div style={{ fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase", color: t.muted, fontFamily: "'Outfit', sans-serif", marginBottom: "0.4rem" }}>Story</div>
          <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Write something…" rows={6} style={{ ...input, fontFamily: font.body, lineHeight: 1.8, resize: "vertical" }} />
        </div>

        <button
          onClick={() => { if (title.trim() && text.trim()) { onSubmit({ title, text, genre }); onClose(); } }}
          style={{ width: "100%", padding: "0.88rem", background: `linear-gradient(135deg, ${t.accent1}, ${t.accent2})`, color: "#fff", border: "none", borderRadius: "10px", fontSize: "0.92rem", fontFamily: "'Outfit', sans-serif", fontWeight: 700, cursor: "pointer", letterSpacing: "0.02em" }}
        >
          Publish story
        </button>
      </div>
    </div>
  );
}

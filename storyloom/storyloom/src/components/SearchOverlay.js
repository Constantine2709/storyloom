import { useState, useRef, useEffect } from "react";
import Avatar from "./Avatar";

export default function SearchOverlay({ stories, onClose, onSelect, theme: t, font }) {
  const [q, setQ] = useState("");
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus(); }, []);

  const results = q.trim().length < 1 ? [] : stories.filter(s =>
    [s.title, s.author, s.genre, s.text].some(f => f.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200, background: t.bg, display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "1rem 1.2rem", display: "flex", alignItems: "center", gap: "0.8rem", borderBottom: `1px solid ${t.border}` }}>
        <span style={{ fontSize: "1.15rem", color: t.muted }}>⌕</span>
        <input
          ref={ref} value={q} onChange={e => setQ(e.target.value)}
          placeholder="Search stories, authors, genres…"
          style={{ flex: 1, border: "none", background: "none", outline: "none", fontSize: "1rem", color: t.text, fontFamily: "'Outfit', sans-serif" }}
        />
        <button onClick={onClose} style={{ background: "none", border: "none", fontSize: "1.1rem", color: t.muted, cursor: "pointer" }}>✕</button>
      </div>

      <div style={{ flex: 1, overflowY: "auto" }}>
        {q.trim().length === 0 && <Empty theme={t} msg="Start typing to search…" />}
        {q.trim().length > 0 && results.length === 0 && <Empty theme={t} msg={`No results for "${q}"`} />}
        {results.map(s => (
          <div key={s.id} onClick={() => onSelect(s)}
            style={{ padding: "1rem 1.4rem", borderBottom: `1px solid ${t.border}`, cursor: "pointer", display: "flex", gap: "1rem", alignItems: "flex-start", transition: "background 0.12s" }}
            onMouseEnter={e => e.currentTarget.style.background = t.border}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
          >
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
                <span style={{ fontFamily: font.display, fontWeight: 700, fontSize: "1rem", color: t.text }}>{s.title}</span>
                {s.isAI && <span style={{ fontSize: "0.55rem", color: t.muted, border: `1px solid ${t.border}`, borderRadius: "10px", padding: "1px 6px", fontFamily: "'Outfit', sans-serif" }}>AI</span>}
              </div>
              <div style={{ fontSize: "0.77rem", color: t.muted, fontFamily: "'Outfit', sans-serif", marginBottom: "0.25rem" }}>{s.author} · {s.genre}</div>
              <div style={{ fontSize: "0.82rem", color: t.text, opacity: 0.6, fontFamily: font.body, lineHeight: 1.5, WebkitLineClamp: 2, display: "-webkit-box", WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                {s.text.replace(/\n/g, " ")}
              </div>
            </div>
            <Avatar authorId={s.authorId} size={36} accent1={t.accent1} accent2={t.accent2} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Empty({ theme: t, msg }) {
  return <div style={{ padding: "2.5rem", textAlign: "center", color: t.muted, fontFamily: "'Outfit', sans-serif", fontSize: "0.88rem" }}>{msg}</div>;
}

import { useState, useEffect } from "react";
import Avatar from "./Avatar";

export default function StoryCard({ story, onLike, onSave, onProfile, visible, theme: t, font }) {
  const [animIn, setAnimIn] = useState(false);

  useEffect(() => {
    if (visible) {
      const id = setTimeout(() => setAnimIn(true), 60);
      return () => clearTimeout(id);
    } else {
      setAnimIn(false);
    }
  }, [visible]);

  return (
    <div style={{
      width: "100%", height: "100%",
      display: "flex", flexDirection: "column",
      justifyContent: "center", alignItems: "flex-start",
      padding: "0 2rem 5rem", boxSizing: "border-box",
      opacity: animIn ? 1 : 0,
      transform: animIn ? "translateY(0)" : "translateY(22px)",
      transition: "opacity 0.48s ease, transform 0.48s ease",
    }}>
      {/* Genre badge */}
      <div style={{ display: "flex", gap: "0.45rem", alignItems: "center", marginBottom: "1.1rem" }}>
        <span style={{ background: t.tag, color: t.tagText, fontSize: "0.62rem", letterSpacing: "0.14em", textTransform: "uppercase", padding: "3px 10px", borderRadius: "20px", fontFamily: "'Outfit', sans-serif", fontWeight: 700 }}>
          {story.genre}
        </span>
        {story.isAI && (
          <span style={{ background: t.border, color: t.muted, fontSize: "0.58rem", letterSpacing: "0.1em", textTransform: "uppercase", padding: "3px 9px", borderRadius: "20px", fontFamily: "'Outfit', sans-serif" }}>
            AI
          </span>
        )}
      </div>

      {/* Title */}
      <h2 style={{ fontFamily: font.display, fontSize: "clamp(1.6rem, 5vw, 2.2rem)", fontWeight: 900, margin: "0 0 1.4rem 0", lineHeight: 1.1, color: t.text, letterSpacing: "-0.025em" }}>
        {story.title}
        <span style={{ display: "block", width: "36px", height: "4px", background: `linear-gradient(90deg, ${t.accent1}, ${t.accent2})`, borderRadius: "2px", marginTop: "0.5rem" }} />
      </h2>

      {/* Story text */}
      <div style={{ fontFamily: font.body, fontSize: "clamp(0.95rem, 2.5vw, 1.05rem)", lineHeight: 1.9, color: t.text, maxWidth: "36ch", opacity: 0.87 }}>
        {story.text.split("\n").map((line, i, arr) => (
          <span key={i}>
            {line === "" ? <br /> : line}
            {line !== "" && i < arr.length - 1 && arr[i + 1] !== "" && <br />}
          </span>
        ))}
      </div>

      {/* Author */}
      <button
        onClick={() => onProfile(story.authorId)}
        style={{ marginTop: "1.8rem", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.6rem", padding: 0 }}
      >
        <Avatar authorId={story.authorId} size={28} accent1={t.accent1} accent2={t.accent2} />
        <span style={{ fontSize: "0.8rem", color: t.muted, fontFamily: "'Outfit', sans-serif", letterSpacing: "0.02em" }}>
          {story.author}
        </span>
      </button>

      {/* Actions */}
      <div style={{ marginTop: "1.1rem", display: "flex", gap: "0.55rem" }}>
        {[
          { key: "liked", icon: story.liked ? "♥" : "♡", label: story.liked ? "Liked" : "Like", color: t.accent1, active: story.liked, action: () => onLike(story.id) },
          { key: "saved", icon: story.saved ? "⊡" : "□", label: story.saved ? "Saved" : "Save", color: t.accent2, active: story.saved, action: () => onSave(story.id) },
        ].map(btn => (
          <button key={btn.key} onClick={btn.action} style={{
            background: btn.active ? btn.color : "transparent",
            color: btn.active ? "#fff" : t.muted,
            border: `1.5px solid ${btn.active ? btn.color : t.border}`,
            borderRadius: "20px", padding: "0.38rem 1rem",
            fontSize: "0.77rem", cursor: "pointer",
            fontFamily: "'Outfit', sans-serif", fontWeight: 600,
            display: "flex", alignItems: "center", gap: "0.35rem",
            transition: "all 0.18s",
          }}>
            <span>{btn.icon}</span>{btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}

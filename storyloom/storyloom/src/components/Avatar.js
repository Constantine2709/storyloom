import { PROFILES } from '../data/stories';

export default function Avatar({ authorId, size = 32, accent1, accent2 }) {
  const palette = [accent1, accent2, "#e67e22", "#27ae60", "#8e44ad", "#e84393"];
  const idx = authorId ? authorId.charCodeAt(0) % palette.length : 0;
  const label = authorId === "ai" ? "✦" : (PROFILES[authorId]?.name?.[0] || "?");
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: palette[idx], color: "#fff",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.38, fontWeight: 700, flexShrink: 0,
      fontFamily: "'Outfit', sans-serif", userSelect: "none",
    }}>
      {label}
    </div>
  );
}

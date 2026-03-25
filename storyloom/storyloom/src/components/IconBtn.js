export default function IconBtn({ onClick, children, title, theme }) {
  return (
    <button
      onClick={onClick}
      title={title}
      onMouseEnter={e => { e.currentTarget.style.borderColor = theme.accent1; e.currentTarget.style.color = theme.accent1; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = theme.border; e.currentTarget.style.color = theme.muted; }}
      style={{
        background: "none", border: `1.5px solid ${theme.border}`,
        borderRadius: "50%", width: 34, height: 34,
        cursor: "pointer", color: theme.muted, fontSize: "1rem",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.15s", fontFamily: "sans-serif", flexShrink: 0,
      }}
    >
      {children}
    </button>
  );
}

import { useState, useRef, useEffect, useCallback } from "react";
import { STORIES, GENRES } from "./data/stories";
import { THEMES, FONTS } from "./theme";
import StoryCard from "./components/StoryCard";
import SearchOverlay from "./components/SearchOverlay";
import ProfileOverlay from "./components/ProfileOverlay";
import CustomisePanel from "./components/CustomisePanel";
import SubmitModal from "./components/SubmitModal";
import Avatar from "./components/Avatar";
import IconBtn from "./components/IconBtn";

export default function App() {
  const [stories, setStories] = useState(STORIES);
  const [activeGenre, setActiveGenre] = useState("All");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [view, setView] = useState("feed");
  const [themeKey, setThemeKey] = useState("default");
  const [fontKey, setFontKey] = useState("serif");
  const [showAI, setShowAI] = useState(true);
  const [overlay, setOverlay] = useState(null);
  const containerRef = useRef(null);
  const startY = useRef(null);

  const theme = THEMES[themeKey];
  const font = FONTS[fontKey];

  const filtered = stories
    .filter(s =>
      (activeGenre === "All" || s.genre === activeGenre) &&
      (view === "saved" ? s.saved : true) &&
      (showAI || !s.isAI)
    )
    .sort((a, b) => (a.isAI ? 1 : 0) - (b.isAI ? 1 : 0));

  useEffect(() => { setCurrentIndex(0); }, [activeGenre, view, showAI]);

  const go = useCallback((dir) => {
    setCurrentIndex(i => Math.max(0, Math.min(filtered.length - 1, i + dir)));
  }, [filtered.length]);

  useEffect(() => {
    const h = (e) => {
      if (!overlay) {
        if (e.key === "ArrowDown") go(1);
        if (e.key === "ArrowUp") go(-1);
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [go, overlay]);

  const handleWheel = useCallback((e) => {
    e.preventDefault();
    if (e.deltaY > 20) go(1);
    else if (e.deltaY < -20) go(-1);
  }, [go]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [handleWheel]);

  const toggleLike = (id) => setStories(s => s.map(x => x.id === id ? { ...x, liked: !x.liked } : x));
  const toggleSave = (id) => setStories(s => s.map(x => x.id === id ? { ...x, saved: !x.saved } : x));

  const handleSubmit = ({ title, text, genre }) => {
    setStories(s => [{ id: Date.now(), title, text, genre, author: "You", authorId: "you", isAI: false, liked: false, saved: false }, ...s]);
    setActiveGenre("All");
    setView("feed");
    setCurrentIndex(0);
  };

  const handleSelectStory = (story) => {
    setOverlay(null);
    setTimeout(() => {
      const idx = filtered.findIndex(s => s.id === story.id);
      if (idx !== -1) setCurrentIndex(idx);
    }, 50);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Serif+Text&family=Outfit:wght@400;500;600;700;800&family=Syne:wght@700;800&family=Courier+Prime:wght@400;700&display=swap');
        body { background: ${theme.bg}; transition: background 0.3s; }
      `}</style>

      <div style={{ width: "100vw", height: "100dvh", display: "flex", flexDirection: "column", background: theme.bg, overflow: "hidden", transition: "background 0.3s" }}>

        {/* HEADER */}
        <div style={{ padding: "0.85rem 1.3rem 0.6rem", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${theme.border}`, flexShrink: 0, background: theme.bg, zIndex: 10, transition: "background 0.3s" }}>
          <span style={{ fontFamily: font.display, fontSize: "1.4rem", fontWeight: 900, background: `linear-gradient(135deg, ${theme.accent1} 20%, ${theme.accent2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: "-0.03em" }}>
            Storyloom
          </span>
          <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
            <IconBtn onClick={() => setOverlay("search")} title="Search" theme={theme}>
              <span style={{ fontSize: "1.15rem", lineHeight: 1 }}>⌕</span>
            </IconBtn>
            <IconBtn onClick={() => setOverlay("profile:you")} title="My Profile" theme={theme}>
              <Avatar authorId="you" size={20} accent1={theme.accent1} accent2={theme.accent2} />
            </IconBtn>
            <IconBtn onClick={() => setOverlay("customise")} title="Customise" theme={theme}>
              <span style={{ fontSize: "1rem" }}>⊙</span>
            </IconBtn>
          </div>
        </div>

        {/* TABS */}
        <div style={{ padding: "0.5rem 1.3rem", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${theme.border}`, flexShrink: 0 }}>
          <div style={{ display: "flex", gap: "0.3rem" }}>
            {[["feed", "Feed"], ["saved", "Saved"]].map(([v, label]) => (
              <button key={v} onClick={() => { setView(v); setCurrentIndex(0); }}
                style={{ background: view === v ? theme.accent1 : "transparent", color: view === v ? "#fff" : theme.muted, border: "none", borderRadius: "20px", padding: "0.3rem 0.85rem", fontSize: "0.75rem", cursor: "pointer", fontFamily: "'Outfit', sans-serif", fontWeight: 700, transition: "all 0.2s" }}>
                {label}
              </button>
            ))}
          </div>
          <button onClick={() => setOverlay("submit")}
            style={{ background: `linear-gradient(135deg, ${theme.accent1}, ${theme.accent2})`, color: "#fff", border: "none", borderRadius: "20px", padding: "0.3rem 1rem", fontSize: "0.75rem", cursor: "pointer", fontFamily: "'Outfit', sans-serif", fontWeight: 700 }}>
            + Write
          </button>
        </div>

        {/* GENRE FILTER */}
        <div style={{ display: "flex", gap: "0.35rem", padding: "0.5rem 1.3rem", overflowX: "auto", borderBottom: `1px solid ${theme.border}`, flexShrink: 0 }}>
          {GENRES.map(g => (
            <button key={g} onClick={() => setActiveGenre(g)}
              style={{ background: activeGenre === g ? theme.accent2 : "transparent", color: activeGenre === g ? "#fff" : theme.muted, border: `1.5px solid ${activeGenre === g ? theme.accent2 : theme.border}`, borderRadius: "20px", padding: "0.27rem 0.8rem", fontSize: "0.68rem", whiteSpace: "nowrap", cursor: "pointer", fontFamily: "'Outfit', sans-serif", fontWeight: 600, transition: "all 0.18s" }}>
              {g}
            </button>
          ))}
        </div>

        {/* FEED */}
        <div
          ref={containerRef}
          onTouchStart={e => { startY.current = e.touches[0].clientY; }}
          onTouchEnd={e => {
            if (startY.current === null) return;
            const d = startY.current - e.changedTouches[0].clientY;
            if (Math.abs(d) > 40) go(d > 0 ? 1 : -1);
            startY.current = null;
          }}
          style={{ flex: 1, position: "relative", overflow: "hidden" }}
        >
          {filtered.length === 0 ? (
            <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: theme.muted, fontFamily: "'Outfit', sans-serif", fontSize: "0.9rem", gap: "0.5rem" }}>
              <span style={{ fontSize: "2rem" }}>✦</span>
              {view === "saved" ? "Nothing saved yet." : "No stories here."}
            </div>
          ) : (
            filtered.map((story, i) => (
              <div key={story.id} style={{ position: "absolute", inset: 0, opacity: i === currentIndex ? 1 : 0, pointerEvents: i === currentIndex ? "auto" : "none", transition: "opacity 0.28s ease" }}>
                <StoryCard story={story} onLike={toggleLike} onSave={toggleSave} onProfile={id => setOverlay(`profile:${id}`)} visible={i === currentIndex} theme={theme} font={font} />
              </div>
            ))
          )}

          {/* Progress dots */}
          {filtered.length > 1 && (
            <div style={{ position: "absolute", right: "1rem", top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: "5px" }}>
              {filtered.map((_, i) => (
                <div key={i} onClick={() => setCurrentIndex(i)}
                  style={{ width: i === currentIndex ? 7 : 4, height: i === currentIndex ? 7 : 4, borderRadius: "50%", background: i === currentIndex ? theme.accent1 : theme.border, cursor: "pointer", transition: "all 0.2s" }} />
              ))}
            </div>
          )}

          {/* Nav arrows */}
          <div style={{ position: "absolute", bottom: "1.2rem", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "0.5rem" }}>
            {[[-1, "↑"], [1, "↓"]].map(([dir, arrow]) => {
              const dis = dir === -1 ? currentIndex === 0 : currentIndex === filtered.length - 1;
              return (
                <button key={dir} onClick={() => go(dir)} disabled={dis}
                  style={{ background: theme.surface, border: `1.5px solid ${theme.border}`, borderRadius: "50%", width: 34, height: 34, cursor: dis ? "default" : "pointer", color: dis ? theme.border : theme.muted, fontSize: "0.9rem", transition: "all 0.18s", boxShadow: dis ? "none" : "0 2px 8px rgba(0,0,0,0.07)" }}>
                  {arrow}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* OVERLAYS */}
      {overlay === "search" && <SearchOverlay stories={stories} onClose={() => setOverlay(null)} onSelect={handleSelectStory} theme={theme} font={font} />}
      {overlay?.startsWith("profile:") && <ProfileOverlay authorId={overlay.split(":")[1]} stories={stories} onClose={() => setOverlay(null)} onSelect={handleSelectStory} theme={theme} font={font} />}
      {overlay === "customise" && <CustomisePanel onClose={() => setOverlay(null)} theme={theme} themeKey={themeKey} fontKey={fontKey} onTheme={setThemeKey} onFont={setFontKey} showAI={showAI} onToggleAI={() => setShowAI(v => !v)} />}
      {overlay === "submit" && <SubmitModal onClose={() => setOverlay(null)} onSubmit={handleSubmit} theme={theme} font={font} />}
    </>
  );
}

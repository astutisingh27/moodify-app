import { useEffect, useState } from "react";
import "./App.css";
import { MOODS } from "./moods";

export default function App() {
  const [currentMood, setCurrentMood] = useState(null);
  const [status, setStatus] = useState({
    dot: "",
    text: "Select a mood to get started."
  });

  const [selectedPlaylist, setSelectedPlaylist] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [search, setSearch] = useState("");

  // ESC key close drawer
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeDrawer();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // 🎧 REAL MUSIC API (iTunes - free)
  const fetchMusic = async (query) => {
    try {
      const res = await fetch(
        `https://itunes.apple.com/search?term=${query}&limit=12`
      );
      const data = await res.json();
      return data.results || [];
    } catch (err) {
      console.error("API error:", err);
      return [];
    }
  };

  const selectMood = async (mood) => {
    if (isAnimating || mood === currentMood) return;

    setCurrentMood(mood);
    setIsAnimating(true);
    setSearch("");

    setStatus({
      dot: "thinking",
      text: "Analyzing your mood..."
    });

    const queryMap = {
      happy: "happy upbeat pop dance",
      sad: "sad emotional songs piano",
      stress: "relaxing calm instrumental",
      chill: "lofi chill ambient music"
    };

    setTimeout(async () => {
      setStatus({
        dot: "thinking",
        text: "Fetching real music for you..."
      });

      const results = await fetchMusic(queryMap[mood]);

      const formattedPlaylist = [
        {
          id: mood + "-api",
          title: `${MOODS[mood].label} Mix`,
          artist: "iTunes API",
          emoji: "🎧",
          genre: "Mixed",
          tracks: results.map((r) => ({
            name: r.trackName,
            artist: r.artistName,
            dur: r.trackTimeMillis
              ? `${Math.floor(r.trackTimeMillis / 60000)}:${String(
                  Math.floor((r.trackTimeMillis % 60000) / 1000)
                ).padStart(2, "0")}`
              : "0:00"
          }))
        }
      ];

      MOODS[mood].playlists = formattedPlaylist;

      setStatus({
        dot: "active",
        text: "Here is your real-time playlist 🎶"
      });

      setIsAnimating(false);
    }, 1000);
  };

  const openDrawer = (playlist) => {
    setSelectedPlaylist(playlist);
    setDrawerOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setSelectedPlaylist(null);
    document.body.style.overflow = "";
  };

  const totalTracks = (moodData) =>
    moodData.playlists.reduce((sum, p) => sum + p.tracks.length, 0);

  const estimateDuration = (tracks) => {
    const totalSeconds = tracks.reduce((sum, t) => {
      const [m, s] = t.dur.split(":").map(Number);
      return sum + m * 60 + s;
    }, 0);

    const mins = Math.round(totalSeconds / 60);

    return mins >= 60
      ? `${Math.floor(mins / 60)}h ${mins % 60}m`
      : `${mins} min`;
  };

  const filteredPlaylists =
    currentMood &&
    MOODS[currentMood].playlists.filter(
      (p) =>
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.genre.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className={`app ${currentMood ? MOODS[currentMood].bgClass : ""}`}>

      {/* HEADER */}
      <header className="header">
        <div className="logo">🎧 Moodify</div>
        <p className="tagline">Tell us how you feel. We'll handle the music.</p>
      </header>

      {/* MOOD GRID */}
      <section className="mood-section">
        <p className="section-hint">Pick your mood</p>

        <div className="mood-grid">
          {Object.keys(MOODS).map((mood) => (
            <button
              key={mood}
              className={`mood-btn ${currentMood === mood ? "active" : ""}`}
              onClick={() => selectMood(mood)}
            >
              <span className="mood-icon">
                {mood === "happy" && "😄"}
                {mood === "sad" && "😢"}
                {mood === "stress" && "😤"}
                {mood === "chill" && "😌"}
              </span>

              <span className="mood-label">{MOODS[mood].label}</span>
              <span className="mood-desc">
                {mood === "happy" && "Upbeat & energetic"}
                {mood === "sad" && "Slow & emotional"}
                {mood === "stress" && "Release & vent"}
                {mood === "chill" && "Calm & relaxed"}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* STATUS */}
      <div className="status-bar">
        <span className={`status-dot ${status.dot}`}></span>
        <span className="status-text">{status.text}</span>
      </div>

      {/* SEARCH */}
      {currentMood && (
        <input
          className="search-box"
          placeholder="Search playlists..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      )}

      {/* RESULTS */}
      {currentMood && (
        <section className="results-section visible">
          <div className="results-header">
            <h2 className="results-title">
              {MOODS[currentMood].label} playlists
            </h2>
            <span className="results-count">
              {MOODS[currentMood].playlists.length} playlists ·{" "}
              {totalTracks(MOODS[currentMood])} tracks
            </span>
          </div>

          <div className="playlist-grid">
            {filteredPlaylists.length > 0 ? (
              filteredPlaylists.map((playlist, i) => (
                <div
                  key={playlist.id}
                  className="playlist-card"
                  style={{ animationDelay: `${i * 70}ms` }}
                  onClick={() => openDrawer(playlist)}
                >
                  <div className="card-top">
                    <div
                      className="card-emoji"
                      style={{ background: MOODS[currentMood].artBg }}
                    >
                      {playlist.emoji}
                    </div>

                    <div className="card-info">
                      <p className="card-title">{playlist.title}</p>
                      <p className="card-sub">{playlist.artist}</p>
                    </div>
                  </div>

                  <div className="card-footer">
                    <span
                      className="genre-tag"
                      style={{
                        background: MOODS[currentMood].tagBg,
                        color: MOODS[currentMood].tagColor,
                        border: `1px solid ${MOODS[currentMood].tagColor}30`
                      }}
                    >
                      {playlist.genre}
                    </span>

                    <span className="track-count">
                      {playlist.tracks.length} tracks
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p style={{ color: "#888", marginTop: "10px" }}>
                No playlists found.
              </p>
            )}
          </div>
        </section>
      )}

      {/* DRAWER */}
      {drawerOpen && selectedPlaylist && (
        <div className="drawer-overlay" onClick={closeDrawer}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()}>
            <button className="drawer-close" onClick={closeDrawer}>
              ✕
            </button>

            <div className="drawer-content">
              <div
                className="drawer-art"
                style={{ background: MOODS[currentMood].artBg }}
              >
                {selectedPlaylist.emoji}
              </div>

              <h2 className="drawer-title">{selectedPlaylist.title}</h2>

              <p className="drawer-artist">
                {selectedPlaylist.artist} ·{" "}
                <span style={{ color: MOODS[currentMood].tagColor }}>
                  {selectedPlaylist.genre}
                </span>{" "}
                · ~{estimateDuration(selectedPlaylist.tracks)}
              </p>

              <ul className="track-list">
                {selectedPlaylist.tracks.map((t, i) => (
                  <li key={i} className="track-item">
                    <span className="track-num">{i + 1}</span>
                    <div className="track-info">
                      <p className="track-name">{t.name}</p>
                      <p className="track-artist-sm">{t.artist}</p>
                    </div>
                    <span className="track-dur">{t.dur}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
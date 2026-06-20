export const MOODS = {
  happy: {
    label: "Happy",
    bgClass: "mood-happy",
    message: "You're glowing ✨ — here are playlists to match that energy.",
    artBg: "rgba(245,166,35,0.15)",
    tagBg: "rgba(245,166,35,0.12)",
    tagColor: "#F5A623",
    playlists: []   // 👈 API will fill this
  },

  sad: {
    label: "Sad",
    bgClass: "mood-sad",
    message: "It's okay to feel this — these songs will sit with you.",
    artBg: "rgba(74,158,232,0.15)",
    tagBg: "rgba(74,158,232,0.12)",
    tagColor: "#4A9EE8",
    playlists: []
  },

  stress: {
    label: "Stressed",
    bgClass: "mood-stress",
    message: "Take a breath. These tracks help you release and reset.",
    artBg: "rgba(232,85,85,0.15)",
    tagBg: "rgba(232,85,85,0.12)",
    tagColor: "#E85555",
    playlists: []
  },

  chill: {
    label: "Chill",
    bgClass: "mood-chill",
    message: "Ease in, ease out — the perfect soundtrack for right now.",
    artBg: "rgba(60,201,138,0.15)",
    tagBg: "rgba(60,201,138,0.12)",
    tagColor: "#3CC98A",
    playlists: []
  }
};
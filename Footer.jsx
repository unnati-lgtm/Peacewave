import React from "react";

export default function Footer() {
  const footerStyle = {
    width: "100%",
    padding: "20px 10px",
    background: "rgba(0, 0, 0, 0.4)",
    backdropFilter: "blur(8px)",
    color: "#e0f2f1",
    textAlign: "center",
    fontFamily: "'Poppins', sans-serif",
    fontSize: "0.9rem",
  };

  const lineStyle = {
    margin: "6px 0",
    opacity: 0.85,
  };

  return (
    <footer style={footerStyle}>
      <p style={lineStyle}>
        🌿 <strong>PeaceWave</strong> — Breathe • Heal • Balance
      </p>

      <p style={lineStyle}>
        For meditation, emotional healing & inner peace
      </p>

      <p style={{ ...lineStyle, fontSize: "0.8rem", opacity: 0.6 }}>
        © {new Date().getFullYear()} PeaceWave | Made By Unnati
      </p>
    </footer>
  );
}

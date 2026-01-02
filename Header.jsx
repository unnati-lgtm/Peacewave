import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header style={styles.header}>
      <div style={styles.inner}>
        <h2 style={styles.logo}>PeaceWave</h2>

        <nav style={styles.nav}>
          <Link style={styles.link} to="/">Home</Link>
          <Link style={styles.link} to="/meditation">Meditation</Link>
          <Link style={styles.link} to="/healing">Emotional Healing</Link>

          {/* 🤖 AI Chatbot */}
          <Link style={styles.chatbotBtn} to="/chatbot">
            Chatbot
          </Link>
        </nav>
      </div>
    </header>
  );
}

const styles = {
  header: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    background: "rgba(0,0,0,0.45)",
    backdropFilter: "blur(12px)",
    zIndex: 1000,
  },
  inner: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "12px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  nav: {
    display: "flex",
    alignItems: "center",
  },
  logo: {
    color: "#99f6e4",
    fontWeight: 600,
    letterSpacing: "1px",
  },
  link: {
    color: "white",
    marginLeft: "20px",
    textDecoration: "none",
    fontWeight: 500,
    opacity: 0.9,
  },
  chatbotBtn: {
    marginLeft: "25px",
    padding: "6px 16px",
    borderRadius: "20px",
    background: "rgba(153,246,228,0.2)",
    color: "#e0f7fa",
    textDecoration: "none",
    fontWeight: 500,
    boxShadow: "0 0 10px rgba(153,246,228,0.3)",
    transition: "all 0.3s ease",
  },
};

import React from "react";

export default function Meditation() {
  const pageStyle = {
    minHeight: "100vh",
    width: "100%",
    overflowX: "hidden",
    padding: "60px 20px",
    position: "relative",
    color: "#e0f7fa",
    fontFamily: "'Poppins', sans-serif",
    textAlign: "center",
  };

  /* Waterfall animated background */
  const waterfallBg = {
    position: "absolute",
    top: "-30%",
    left: "-30%",
    width: "160%",
    height: "160%",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1600&q=60')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    animation: "waterFlow 45s linear infinite",
    opacity: 0.25,
    zIndex: 0,
  };

  /* Dark overlay for calm feel */
  const overlay = {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(180deg, rgba(9,30,31,0.85), rgba(15,61,62,0.85), rgba(19,78,74,0.9))",
    zIndex: 1,
  };

  const content = {
    position: "relative",
    zIndex: 2,
  };

  const titleStyle = {
    fontSize: "2.8rem",
    marginBottom: "10px",
    fontWeight: 700,
    textShadow: "0 0 12px rgba(255,255,255,0.25)",
  };

  const subtitleStyle = {
    fontSize: "1.1rem",
    maxWidth: "650px",
    margin: "0 auto 40px",
    opacity: 0.85,
  };

  const sectionStyle = {
    maxWidth: "850px",
    margin: "0 auto 25px",
    padding: "25px",
    background: "rgba(255,255,255,0.10)",
    borderRadius: "18px",
    backdropFilter: "blur(12px)",
    boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
    textAlign: "left",
  };

  const sectionTitle = {
    fontSize: "1.4rem",
    marginBottom: "12px",
    color: "#99f6e4",
  };

  const listStyle = {
    paddingLeft: "20px",
    lineHeight: "1.7",
    opacity: 0.9,
  };

  const breathingCircle = {
    width: "160px",
    height: "160px",
    margin: "40px auto",
    borderRadius: "50%",
    background: "radial-gradient(circle, #99f6e4, #0f766e)",
    animation: "breathe 8s ease-in-out infinite",
    boxShadow: "0 0 40px rgba(153,246,228,0.5)",
  };

  return (
    <div style={pageStyle}>
      <div style={waterfallBg}></div>
      <div style={overlay}></div>

      <div style={content}>
        <h1 style={titleStyle}>Meditation</h1>
        <p style={subtitleStyle}>
          Meditation is not about stopping thoughts —  
          it is about observing them with kindness.
        </p>

        <div style={breathingCircle}></div>

        <div style={sectionStyle}>
          <h3 style={sectionTitle}>🧘‍♀️ 5-Minute Calm Breathing</h3>
          <ul style={listStyle}>
            <li>Sit comfortably with a straight spine.</li>
            <li>Inhale slowly through the nose for 4 seconds.</li>
            <li>Hold gently for 2 seconds.</li>
            <li>Exhale through the mouth for 6 seconds.</li>
            <li>Repeat for 5 minutes.</li>
          </ul>
        </div>

        <div style={sectionStyle}>
          <h3 style={sectionTitle}>🌿 Mindfulness Practice</h3>
          <ul style={listStyle}>
            <li>Notice the sensation of your breath.</li>
            <li>If your mind wanders, gently bring it back.</li>
            <li>No judgment. No forcing. Just awareness.</li>
          </ul>
        </div>

        <div style={sectionStyle}>
          <h3 style={sectionTitle}>🧠 Meditation While Doing Your Work</h3>
          <p style={{ lineHeight: "1.7", opacity: 0.9 }}>
            Meditation does not require silence or closed eyes.  
            You can meditate while working, walking, typing, or creating.
            <br /><br />
            When you observe your actions without interference —  
            without trying to change anything —  
            <strong> that observation itself is meditation.</strong>
          </p>

          <p style={{ lineHeight: "1.7", opacity: 0.9 }}>
            Neuroscience calls this <strong>metacognition</strong> —  
            the brain’s ability to observe its own activity.
          </p>

          <ul style={listStyle}>
            <li>The Default Mode Network becomes quiet</li>
            <li>The Prefrontal Cortex becomes active</li>
            <li>The amygdala relaxes</li>
          </ul>

          <p style={{ lineHeight: "1.7", opacity: 0.9 }}>
            Do your work normally.  
            Just watch yourself doing it — like a viewer.
            <br />
            No correction. No judgment. Just awareness.
          </p>
        </div>

        <div style={{ ...sectionStyle, textAlign: "center" }}>
          <h3 style={sectionTitle}>✨ Meditation Affirmation</h3>
          <p style={{ fontSize: "1.1rem", opacity: 0.9 }}>
            “With every breath, I become calmer.  
            My mind is safe. My body is relaxed.”
          </p>
        </div>
      </div>

      <style>
        {`
          @keyframes breathe {
            0% { transform: scale(1); opacity: 0.7; }
            50% { transform: scale(1.25); opacity: 1; }
            100% { transform: scale(1); opacity: 0.7; }
          }

          @keyframes waterFlow {
            0% { transform: translate(0, 0); }
            100% { transform: translate(15%, 15%); }
          }
        `}
      </style>
    </div>
  );
}

import React from "react";

export default function Healing() {
  const pageStyle = {
    minHeight: "100vh",
    padding: "80px 20px",
    background:
      "linear-gradient(rgba(15,32,39,0.85), rgba(32,58,67,0.85), rgba(44,83,100,0.9))",
    color: "#e0f2f1",
    fontFamily: "'Poppins', sans-serif",
    textAlign: "center",
    position: "relative",
    overflow: "hidden",
  };

  const waterFlow = {
    position: "absolute",
    top: "-50%",
    left: "-50%",
    width: "200%",
    height: "200%",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=60')",
    backgroundSize: "cover",
    opacity: 0.18,
    animation: "waterMove 40s linear infinite",
    zIndex: 0,
  };

  const content = {
    position: "relative",
    zIndex: 2,
  };

  const cardStyle = {
    maxWidth: "850px",
    margin: "0 auto 30px",
    padding: "30px",
    background: "rgba(255,255,255,0.14)",
    borderRadius: "22px",
    backdropFilter: "blur(14px)",
    boxShadow: "0 12px 35px rgba(0,0,0,0.35)",
    textAlign: "left",
  };

  const cardTitle = {
    fontSize: "1.35rem",
    marginBottom: "14px",
    color: "#b2dfdb",
  };

  const listStyle = {
    paddingLeft: "20px",
    lineHeight: "1.75",
  };

  const pStyle = {
    lineHeight: "1.75",
    marginBottom: "12px",
    opacity: 0.95,
  };

  return (
    <div style={pageStyle}>
      <div style={waterFlow}></div>

      <div style={content}>
        <h1 style={{ fontSize: "2.8rem", marginBottom: "12px" }}>
          Emotional Healing
        </h1>

        <p style={{ maxWidth: "650px", margin: "0 auto 50px", opacity: 0.9 }}>
          If your mind feels heavy, restless, or tired — pause here.  
          Healing begins with kindness towards yourself.
        </p>

        <div style={cardStyle}>
          <h3 style={cardTitle}>🌿 When you are Overthinking</h3>
          <ul style={listStyle}>
            <li>Close your eyes and take 5 slow deep breaths.</li>
            <li>Say silently: <i>“This thought does not define me.”</i></li>
            <li>Write your worries on paper, then leave them there.</li>
            <li>Limit decisions for today — rest is also progress.</li>
          </ul>
        </div>

        <div style={cardStyle}>
          <h3 style={cardTitle}>💙 When you feel Sad or Empty</h3>
          <ul style={listStyle}>
            <li>Your feelings are valid — do not suppress them.</li>
            <li>Drink warm water or tea slowly.</li>
            <li>Place a hand on your heart and breathe gently.</li>
            <li>Reach out to someone you trust, even briefly.</li>
          </ul>
        </div>

        <div style={cardStyle}>
          <h3 style={cardTitle}>🧠 How Emotions Affect Your Body</h3>

          <p style={pStyle}>
            When you think repeatedly about the past or worry about the future,
            those emotions do not remain only in the mind.
            The brain sends the same emotional signals again and again.
          </p>

          <p style={pStyle}>
            Neuroscience shows that unresolved emotions activate the
            <strong> stress-response system</strong>.
            Stress hormones like cortisol travel through the body and affect
            metabolism, digestion, immunity, and cellular function.
          </p>

          <ul style={listStyle}>
            <li>Emotional stress gets stored in tissues and muscles</li>
            <li>Metabolism becomes disturbed</li>
            <li>The nervous system remains in survival mode</li>
          </ul>

          <p style={pStyle}>
            When you return to the <strong>present moment</strong>,
            the brain receives a signal of safety.
            The body stops fighting.
            Healing begins naturally.
          </p>

          <p style={pStyle}>
            Being present does not mean ignoring pain —
            it means allowing the body to relax and recover.
          </p>
        </div>

        <div style={cardStyle}>
          <h3 style={cardTitle}>🧘 Gentle Healing Practice (5 minutes)</h3>
          <ul style={listStyle}>
            <li>Sit comfortably and relax your shoulders.</li>
            <li>Inhale for 4 seconds, exhale for 6 seconds.</li>
            <li>Let thoughts pass without engagement.</li>
            <li>End with gratitude for yourself.</li>
          </ul>
        </div>

        <div style={{ ...cardStyle, textAlign: "center" }}>
          <h3 style={cardTitle}>✨ Healing Affirmation</h3>
          <p style={{ fontSize: "1.15rem" }}>
            “I am allowed to rest.  
            I am allowed to heal.  
            I am becoming peaceful, one breath at a time.”
          </p>
        </div>
      </div>

      <style>
        {`
          @keyframes waterMove {
            0% { transform: translate(0, 0); }
            100% { transform: translate(25%, 25%); }
          }
        `}
      </style>
    </div>
  );
}

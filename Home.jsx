import React from "react";

export default function Home() {
  const container = {
    position: "relative",
    width: "100vw",
    minHeight: "100vh",
    overflow: "hidden",
    fontFamily: "'Poppins', sans-serif",
    color: "white",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
  };

  const content = {
    position: "relative",
    zIndex: 4,
    maxWidth: "700px",
    padding: "20px",
  };

  const title = {
    fontSize: "3rem",
    fontWeight: 700,
    textShadow: "0 0 20px rgba(0,0,0,0.9)",
  };

  const subtitle = {
    fontSize: "1.2rem",
    opacity: 0.95,
    marginTop: "12px",
  };

  const leaf = (top, left, delay, size) => ({
    position: "absolute",
    top,
    left,
    width: size,
    opacity: 0.5,
    zIndex: 3,
    animation: `leafFloat 18s linear ${delay}s infinite`,
  });

  return (
    <div style={container}>
      {/* 🌿 SLIDESHOW BACKGROUND */}
      <div className="slideshow">
        <div className="slide slide1"></div>
        <div className="slide slide2"></div>
        <div className="slide slide3"></div>
        <div className="slide slide4"></div>
      </div>

      {/* 🌫️ OVERLAY */}
      <div className="overlay"></div>

      {/* 🍃 LEAVES */}
      <svg style={leaf("80%", "12%", 0, "60px")} viewBox="0 0 64 64">
        <path d="M32 2C14 12 6 28 6 46c0 10 8 16 16 16 18 0 34-18 34-36C56 10 44 4 32 2z" fill="#c8f7c5"/>
      </svg>

      <svg style={leaf("55%", "85%", 6, "70px")} viewBox="0 0 64 64">
        <path d="M32 2C10 16 4 36 4 48c0 8 6 14 14 14 20 0 42-20 42-38C60 8 44 4 32 2z" fill="#b8e994"/>
      </svg>

      <svg style={leaf("30%", "50%", 10, "50px")} viewBox="0 0 64 64">
        <path d="M32 2C12 18 8 36 8 48c0 8 6 12 12 12 18 0 36-16 36-34C56 10 44 4 32 2z" fill="#dff9fb"/>
      </svg>

      {/* 🌱 CONTENT */}
      <div style={content}>
        <h1 style={title}>PeaceWave</h1>
        <p style={subtitle}>
          Flow with nature — forests, lakes, and gentle waters  
          guiding your breath 🌲🌊
        </p>
      </div>

      {/* 🎨 INLINE CSS */}
      <style>
        {`
          html, body, #root {
            margin: 0;
            height: 100%;
          }

          .slideshow {
            position: absolute;
            inset: 0;
            z-index: 1;
          }

          .slide {
            position: absolute;
            inset: 0;
            background-size: cover;
            background-position: center;
            opacity: 0;
            animation: slideShow 48s infinite;
          }

          .slide1 {
            background-image: url("https://images.unsplash.com/photo-1501785888041-af3ef285b470");
            animation-delay: 0s;
          }

          .slide2 {
            background-image: url("https://images.unsplash.com/photo-1500530855697-b586d89ba3ee");
            animation-delay: 12s;
          }

          .slide3 {
            background-image: url("https://images.unsplash.com/photo-1441974231531-c6227db76b6e");
            animation-delay: 24s;
          }

          .slide4 {
            background-image: url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e");
            animation-delay: 36s;
          }

          .overlay {
            position: absolute;
            inset: 0;
            background: rgba(0,0,0,0.45);
            z-index: 2;
          }

          @keyframes slideShow {
            0% {
              opacity: 0;
              transform: scale(1);
            }
            8% {
              opacity: 1;
            }
            25% {
              opacity: 1;
              transform: scale(1.08);
            }
            33% {
              opacity: 0;
            }
            100% {
              opacity: 0;
            }
          }

          @keyframes leafFloat {
            0% {
              transform: translateY(0) rotate(0deg);
              opacity: 0.2;
            }
            50% {
              transform: translateY(-160px) rotate(180deg);
              opacity: 0.8;
            }
            100% {
              transform: translateY(-320px) rotate(360deg);
              opacity: 0.2;
            }
          }
        `}
      </style>
    </div>
  );
}

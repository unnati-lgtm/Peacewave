import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Meditation from "./pages/Meditation";
import Healing from "./pages/Healing";
import Chatbot from "./pages/Chatbot"; // ✅ ADD THIS

export default function App() {
  return (
    <BrowserRouter>
      <Header />

      {/* 🔽 This wrapper prevents header overlap */}
      <div style={{ paddingTop: "70px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/meditation" element={<Meditation />} />
          <Route path="/healing" element={<Healing />} />
          <Route path="/chatbot" element={<Chatbot />} /> {/* 🤖 */}
        </Routes>
      </div>

      <Footer />
    </BrowserRouter>
  );
}

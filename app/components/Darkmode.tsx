"use client";

import { useState, useEffect } from "react";

export default function DarkMode() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.body.style.backgroundColor = "#111";
      document.body.style.color = "white";
    } else {
      document.body.style.backgroundColor = "white";
      document.body.style.color = "black";
    }
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      style={{
        padding: "10px 20px",
        backgroundColor: dark ? "white" : "black",
        color: dark ? "black" : "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
      }}
    >
      {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}
import React, { useState, useEffect } from "react";

function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved) return saved;
    } catch (e) {}
    return window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  });

  useEffect(() => {
    document.body.classList.toggle("light-theme", theme === "light");
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
  }, [theme]);

  const handleThemeToggle = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <button
      type="button"
      id="theme-toggle"
      className="theme-toggle"
      onClick={handleThemeToggle}
      aria-label="Toggle theme"
    >
      <i className={theme === "light" ? "fa-solid fa-moon" : "fa-solid fa-sun"}></i>
    </button>
  );
}

export default ThemeToggle;
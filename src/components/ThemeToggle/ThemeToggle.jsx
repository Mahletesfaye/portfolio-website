import React from 'react';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import { useState, useEffect } from "react";

function ThemeToggle() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.body.classList.toggle(
      "light-theme",
      theme === "light"
    );
  }, [theme]);

  const handleThemeToggle = () => {
    setTheme((prevTheme) =>
      prevTheme === "light" ? "dark" : "light"
    );
  };

  return (
    <button
      type="button"
      id="theme-toggle"
      className="theme-toggle"
      onClick={handleThemeToggle}
      aria-label="Toggle theme"
    >
      <ThemeToggle />
      <i
        className={
          theme === "light"
            ? "ri-moon-line"
            : "ri-sun-line"
        }
      ></i>
    </button>
  );
}

export default ThemeToggle;

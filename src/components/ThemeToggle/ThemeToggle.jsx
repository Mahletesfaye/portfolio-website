
import { useState, useEffect } from "react";

function ThemeToggle() {

  // Store the current theme
  const [theme, setTheme] = useState("dark");

  // Apply the selected theme
  useEffect(() => {
    if (theme === "light") {
      document.body.classList.add("light-theme");
      document.classList.add("fa-solid fa-sun");
      document.body.classList.add("light-theme");
    } else {
      document.body.classList.remove("");
    }
  }, [theme]);

  // Handle theme button click
  const handleThemeToggle = () => {
    setTheme((prevTheme) =>
      prevTheme === "light" ? "dark" : "light"
    );
  };

  return (
    <button
      id="theme-toggle"
      className="theme-toggle"
      onClick={handleThemeToggle}
    >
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

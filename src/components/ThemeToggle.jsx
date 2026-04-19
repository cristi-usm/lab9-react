import { memo } from "react";
import { useTheme } from "../hooks/useTheme";

export const ThemeToggle = memo(function ThemeToggle() {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <div className="d-flex justify-content-end p-3 container">
      <div className="form-check form-switch card shadow-sm px-5 py-2 border-0">
        <input
          className="form-check-input"
          type="checkbox"
          role="switch"
          id="themeSwitch"
          checked={isDarkMode}
          onChange={toggleTheme}
          style={{ cursor: "pointer" }}
        />
        <label 
          className="form-check-label fw-bold ms-2" 
          htmlFor="themeSwitch" 
          style={{ cursor: "pointer" }}
        >
          {isDarkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </label>
      </div>
    </div>
  );
});
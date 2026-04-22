import { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(
    localStorage.getItem("tema") || "light"
  );

  useEffect(() => {
    localStorage.setItem("tema", tema);
    document.body.className = tema;
  }, [tema]);

  return (
    <ThemeContext.Provider value={{ tema, setTema }}>
      {children}
    </ThemeContext.Provider>
  );
}
import { useContext } from "react";
import { ThemeContext } from "../context/CreateThemeContext";


export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (context === undefined) {
    throw new Error("useTheme trebuie utilizat în interiorul unui ThemeProvider");
  }

  return context;
};
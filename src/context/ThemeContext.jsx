import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext()

export default function ThemeContextProvider({ children }) {
    const [isWhite, setTheme] = useState(() => {
        const saved = localStorage.getItem("theme")
        if (saved) return saved === "light"
        return !window.matchMedia("(prefers-color-scheme: dark)").matches
    })

    useEffect(() => {
        document.documentElement.classList.toggle("dark", !isWhite)
        localStorage.setItem("theme", isWhite ? "light" : "dark")
    }, [isWhite])

    return (
        <ThemeContext value={{ isWhite, setTheme }}>
            {children}
        </ThemeContext>
    )
}

export function useThemeContext() {
    return useContext(ThemeContext)
}
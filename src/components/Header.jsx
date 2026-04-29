import { useThemeContext } from "../context/ThemeContext"
import "./Header.css"

export default function Header() {
    const { isWhite, setTheme } = useThemeContext()

return (
    <div className={`header-container${isWhite ? "" : " dark"}`}>
        <img src="/logo.svg" alt="Logo" className="header-logo" />
        <button className="header-theme-switch"
        onClick={() => setTheme(!isWhite)}aria-label="Schimbă tema"/>
    </div>
    )
}
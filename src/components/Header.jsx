import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__title">
          <h1>CountryPeek</h1>
        </Link>

        <button
          className="theme-toggle"
          onClick={toggleTheme}
        >
          {theme === "light"
            ? "Dark Mode"
            : "Light Mode"}
        </button>
      </div>
    </header>
  );
}

export default Header;
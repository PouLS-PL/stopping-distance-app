import "./Header.css";

export default function Header({
  lang,
  isDarkMode,
  t,
  onToggleLanguage,
  onToggleTheme,
  onToggleSettings,
}) {
  return (
    <header className="app-header">
      <button
        type="button"
        onClick={onToggleLanguage}
        className="header-icon-button"
        aria-label={lang === "pl" ? "Switch to English" : "Przełącz na polski"}
      >
        <img
          src={lang === "pl" ? "/flag_gb.svg" : "/flag_pl.svg"}
          alt={lang === "pl" ? "Polski" : "English"}
        />
      </button>

      <button
        type="button"
        role="switch"
        aria-checked={isDarkMode}
        aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
        className="theme-toggle"
        onClick={onToggleTheme}
      >
        <span className="theme-toggle-track" aria-hidden="true">
          <span className="theme-toggle-thumb" />
        </span>
        <span className="theme-toggle-label">
          {isDarkMode ? t.darkMode : t.lightMode}
        </span>
      </button>

      <button
        type="button"
        onClick={onToggleSettings}
        className="header-icon-button"
        aria-label={t.settingsTitle}
      >
        <img src="/settings.png" alt="" />
      </button>
    </header>
  );
}

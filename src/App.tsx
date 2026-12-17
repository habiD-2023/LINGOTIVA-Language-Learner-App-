import { useState } from "react";
import "./App.css";

const languages = [
  {
    name: "English",
    country: "🇬🇧",
    level: "A1 – C2",
    learners: "Global language",
  },
  {
    name: "French",
    country: "🇫🇷",
    level: "A1 – C2",
    learners: "Romance language",
  },
  {
    name: "Spanish",
    country: "🇪🇸",
    level: "A1 – C2",
    learners: "Speak with confidence",
  },
  {
    name: "German",
    country: "🇩🇪",
    level: "A1 – C2",
    learners: "Explore new opportunities",
  },
];

function App() {
  const [selectedLanguage, setSelectedLanguage] = useState("English");

  return (
    <main className="app">
      <header className="navbar">
        <a className="brand" href="#">
          <span className="brand-mark">L</span>
          <span>
            LINGOTIVA<span className="brand-dot">.</span>
          </span>
        </a>

        <nav className="nav-links">
          <a href="#languages">Languages</a>
          <a href="#method">Our method</a>
          <a href="#about">About us</a>
        </nav>

        <div className="nav-actions">
          <button className="login-button">Log in</button>
          <button className="signup-button">
            Get started <span>↗</span>
          </button>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-dot"></span>
            YOUR WORLD. YOUR LANGUAGES.
          </div>

          <h1>
            A new language.
            <br />
            <span>A wider world.</span>
          </h1>

          <p className="hero-description">
            Discover the joy of learning languages. Build real-world skills,
            connect with people and open doors to new possibilities.
          </p>

          <div className="hero-buttons">
            <a href="#languages" className="primary-cta">
              Start learning <span>↗</span>
            </a>
            <a href="#method" className="secondary-cta">
              Discover our method <span>→</span>
            </a>
          </div>

          <div className="hero-note">
            <span>✦</span> Learn at your own pace. Grow without borders.
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow"></div>
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="globe-card">
            <div className="globe-top">
              <span>THE WORLD IS YOURS</span>
              <span>✳</span>
            </div>

            <div className="globe">
              <div className="globe-lines"></div>
              <span className="globe-emoji">🌍</span>
            </div>

            <div className="globe-bottom">
              <span>One world.</span>
              <strong>Many languages.</strong>
            </div>
          </div>

          <div className="floating-card floating-top">
            <span className="floating-icon">🇫🇷</span>
            <div>
              <strong>Bonjour!</strong>
              <small>French · A1</small>
            </div>
          </div>

          <div className="floating-card floating-bottom">
            <span className="floating-icon">🇪🇸</span>
            <div>
              <strong>¡Hola!</strong>
              <small>Spanish · A1</small>
            </div>
          </div>
        </div>
      </section>

      <section className="languages-section" id="languages">
        <div className="section-heading">
          <div>
            <span className="section-label">FIND YOUR LANGUAGE</span>
            <h2>Where will you begin?</h2>
            <p>Choose a language. Discover a whole new world.</p>
          </div>
          <span className="language-count">04 LANGUAGES TO EXPLORE</span>
        </div>

        <div className="language-grid">
          {languages.map((language) => (
            <button
              className={`language-card ${
                selectedLanguage === language.name ? "selected" : ""
              }`}
              key={language.name}
              onClick={() => setSelectedLanguage(language.name)}
              type="button"
            >
              <span className="language-flag">{language.country}</span>
              <span className="language-info">
                <strong>{language.name}</strong>
                <small>{language.learners}</small>
              </span>
              <span className="language-level">{language.level}</span>
              <span className="language-arrow">↗</span>
            </button>
          ))}
        </div>

        <div className="selection-note">
          Your selected language: <strong>{selectedLanguage}</strong>
        </div>
      </section>

      <section className="method-section" id="method">
        <span className="section-label">THE LINGOTIVA APPROACH</span>
        <h2>Learning that moves with you.</h2>
        <p>
          Build confidence through structured lessons, meaningful practice and
          steady progress.
        </p>
        <div className="method-points">
          <div>
            <span>01</span>
            <strong>Learn</strong>
            <small>Clear, structured lessons</small>
          </div>
          <div>
            <span>02</span>
            <strong>Practice</strong>
            <small>Use what you learn</small>
          </div>
          <div>
            <span>03</span>
            <strong>Progress</strong>
            <small>Grow with every step</small>
          </div>
        </div>
      </section>

      <footer className="footer" id="about">
        <a className="brand" href="#">
          <span className="brand-mark">L</span>
          <span>
            LINGOTIVA<span className="brand-dot">.</span>
          </span>
        </a>
        <p>Learn beyond borders.</p>
        <span>© 2026 LINGOTIVA. All rights reserved.</span>
      </footer>
    </main>
  );
}

export default App;

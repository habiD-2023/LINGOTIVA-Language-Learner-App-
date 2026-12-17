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

const levels = ["Beginner", "Elementary", "Intermediate", "Advanced"];
const goals = ["Travel", "Education", "Career", "Personal growth"];

const courseData = [
  {
    name: "English",
    country: "🇬🇧",
    description: "Build confidence in the world's most widely used language.",
    category: "Global communication",
    lessons: 48,
    modules: [
      "Getting started with English",
      "Everyday words and expressions",
      "Building your first sentences",
      "Speaking in everyday situations",
    ],
  },
  {
    name: "French",
    country: "🇫🇷",
    description: "Discover French through practical communication and culture.",
    category: "Romance language",
    lessons: 42,
    modules: [
      "Bonjour: Your first French words",
      "Introducing yourself",
      "Everyday vocabulary",
      "Simple conversations",
    ],
  },
  {
    name: "Spanish",
    country: "🇪🇸",
    description: "Learn to communicate naturally in Spanish-speaking settings.",
    category: "Global communication",
    lessons: 40,
    modules: [
      "Hola: Your first Spanish words",
      "Introducing yourself",
      "Useful everyday expressions",
      "Building simple conversations",
    ],
  },
  {
    name: "German",
    country: "🇩🇪",
    description: "Develop practical German skills for study, work and travel.",
    category: "European language",
    lessons: 40,
    modules: [
      "Hallo: Your first German words",
      "Introducing yourself",
      "Essential German vocabulary",
      "Everyday communication",
    ],
  },
];

function getCEFRLevel(level: string) {
  const levelMap: Record<string, string> = {
    Beginner: "A1 – A2",
    Elementary: "A2 – B1",
    Intermediate: "B1 – B2",
    Advanced: "C1 – C2",
  };

  return levelMap[level] || "A1 – A2";
}

function Dashboard({
  language,
  level,
  goal,
  onExit,
}: {
  language: string;
  level: string;
  goal: string;
  onExit: () => void;
}) {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [startedCourses, setStartedCourses] = useState<string[]>([]);

  const navigation = [
    { name: "Dashboard", icon: "⌂" },
    { name: "My Courses", icon: "▤" },
    { name: "Practice", icon: "✎" },
    { name: "Vocabulary", icon: "文" },
    { name: "My Progress", icon: "↗" },
  ];

  const selectedCourseData = courseData.find(
    (course) => course.name === selectedCourse,
  );

  const openCourses = () => {
    setSelectedCourse(null);
    setActiveTab("My Courses");
  };

  const startCourse = (courseName: string) => {
    setStartedCourses((current) =>
      current.includes(courseName) ? current : [...current, courseName],
    );
  };

  return (
    <main className="dashboard">
      <aside className="dashboard-sidebar">
        <a className="brand" href="#" onClick={onExit}>
          <span className="brand-mark">L</span>
          <span>
            LINGOTIVA<span className="brand-dot">.</span>
          </span>
        </a>

        <div className="dashboard-nav-label">LEARNING SPACE</div>

        <nav className="dashboard-navigation">
          {navigation.map((item) => (
            <button
              key={item.name}
              className={`dashboard-nav-item ${
                activeTab === item.name ? "active" : ""
              }`}
              onClick={() => {
                setActiveTab(item.name);
                setSelectedCourse(null);
              }}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="guest-profile">
            <div className="guest-avatar">G</div>
            <div>
              <strong>Guest learner</strong>
              <small>Free account</small>
            </div>
          </div>

          <button className="dashboard-exit" onClick={onExit}>
            ← Back to homepage
          </button>
        </div>
      </aside>

      <section className="dashboard-main">
        <header className="dashboard-topbar">
          <div>
            <span className="section-label">YOUR LEARNING SPACE</span>
            <h2>{activeTab}</h2>
          </div>
          <span className="guest-badge">● Guest mode</span>
        </header>

        {activeTab === "Dashboard" && (
          <>
            <section className="dashboard-welcome">
              <div>
                <span className="section-label">WELCOME TO LINGOTIVA</span>
                <h1>Good to have you here.</h1>
                <p>Your journey towards a wider world starts today.</p>
              </div>
              <div className="welcome-decoration">✦</div>
            </section>

            <section className="dashboard-course">
              <div>
                <span className="course-eyebrow">YOUR CURRENT LANGUAGE</span>
                <h2>
                  {languages.find((item) => item.name === language)?.country}{" "}
                  {language}
                </h2>
                <p>
                  {level} level · Goal: {goal}
                </p>
                <button className="dashboard-primary" onClick={openCourses}>
                  Explore courses <span>→</span>
                </button>
              </div>
              <div className="course-decoration">🌍</div>
            </section>

            <div className="dashboard-stats">
              <div className="stat-card">
                <span>✦</span>
                <strong>0 XP</strong>
                <small>Total experience</small>
              </div>
              <div className="stat-card">
                <span>🔥</span>
                <strong>0 days</strong>
                <small>Learning streak</small>
              </div>
              <div className="stat-card">
                <span>▤</span>
                <strong>0</strong>
                <small>Lessons completed</small>
              </div>
            </div>

            <section className="dashboard-bottom-grid">
              <div className="dashboard-content-card">
                <span className="section-label">YOUR NEXT STEP</span>
                <h3>Ready to begin?</h3>
                <p>
                  Your learning path is waiting. Start exploring lessons
                  designed around your language and level.
                </p>
                <button className="dashboard-text-button" onClick={openCourses}>
                  Discover courses →
                </button>
              </div>

              <div className="dashboard-content-card">
                <span className="section-label">DAILY LEARNING GOAL</span>
                <h3>Build your habit.</h3>
                <p>
                  Consistent practice is the key to becoming confident in a new
                  language.
                </p>
                <div className="goal-progress">
                  <span>Today's progress</span>
                  <strong>0 / 15 min</strong>
                </div>
                <div className="goal-track">
                  <div />
                </div>
              </div>
            </section>
          </>
        )}

        {activeTab === "My Courses" && (
          <section className="courses-section">
            {!selectedCourseData ? (
              <>
                <div className="courses-intro">
                  <span className="section-label">YOUR LEARNING JOURNEY</span>
                  <h1>Explore your courses.</h1>
                  <p>
                    Choose a language and start building skills one lesson at a
                    time.
                  </p>
                </div>

                <div className="courses-summary">
                  <div>
                    <strong>{courseData.length}</strong>
                    <span>Available languages</span>
                  </div>
                  <div>
                    <strong>{startedCourses.length}</strong>
                    <span>Courses started</span>
                  </div>
                  <div>
                    <strong>{getCEFRLevel(level)}</strong>
                    <span>Your learning level</span>
                  </div>
                </div>

                <div className="course-grid">
                  {courseData.map((course) => {
                    const isRecommended = course.name === language;
                    const isStarted = startedCourses.includes(course.name);

                    return (
                      <article
                        className={`course-card ${
                          isRecommended ? "recommended-course" : ""
                        }`}
                        key={course.name}
                      >
                        <div className="course-card-top">
                          <span className="course-flag">{course.country}</span>
                          {isRecommended && (
                            <span className="recommended-label">
                              RECOMMENDED
                            </span>
                          )}
                        </div>

                        <span className="course-category">
                          {course.category}
                        </span>

                        <h3>{course.name}</h3>
                        <p>{course.description}</p>

                        <div className="course-meta">
                          <span>{getCEFRLevel(level)}</span>
                          <span>{course.lessons} planned lessons</span>
                        </div>

                        <div className="course-card-footer">
                          <span className="course-status">
                            {isStarted ? "● Started" : "○ Not started"}
                          </span>
                          <button
                            className="course-view-button"
                            onClick={() => setSelectedCourse(course.name)}
                          >
                            View course →
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="course-detail">
                <button
                  className="course-back-button"
                  onClick={() => setSelectedCourse(null)}
                >
                  ← All courses
                </button>

                <div className="course-detail-header">
                  <span className="course-flag">
                    {selectedCourseData.country}
                  </span>
                  <span className="section-label">COURSE OVERVIEW</span>
                  <h1>{selectedCourseData.name}</h1>
                  <p>{selectedCourseData.description}</p>
                  <div className="course-meta">
                    <span>{getCEFRLevel(level)}</span>
                    <span>{selectedCourseData.lessons} planned lessons</span>
                  </div>
                </div>

                <div className="course-modules">
                  <span className="section-label">YOUR LEARNING PATH</span>
                  <h2>Course modules</h2>

                  {selectedCourseData.modules.map((module, index) => (
                    <div className="course-module" key={module}>
                      <span className="module-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <strong>{module}</strong>
                        <small>Module {index + 1}</small>
                      </div>
                      <span className="module-arrow">→</span>
                    </div>
                  ))}
                </div>

                <div className="course-start-panel">
                  <div>
                    <strong>
                      {startedCourses.includes(selectedCourseData.name)
                        ? "You're enrolled in this course."
                        : "Ready to start learning?"}
                    </strong>
                    <p>
                      {startedCourses.includes(selectedCourseData.name)
                        ? "Your course has been added to your learning space."
                        : "Begin your learning journey with this course."}
                    </p>
                  </div>

                  <button
                    className="dashboard-primary"
                    onClick={() => startCourse(selectedCourseData.name)}
                    disabled={startedCourses.includes(selectedCourseData.name)}
                  >
                    {startedCourses.includes(selectedCourseData.name)
                      ? "Course started ✓"
                      : "Start learning →"}
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {activeTab !== "Dashboard" && activeTab !== "My Courses" && (
          <section className="dashboard-placeholder">
            <div className="onboarding-symbol">✦</div>
            <span className="section-label">COMING TO YOUR LEARNING SPACE</span>
            <h1>{activeTab}</h1>
            <p>
              We're preparing this part of LINGOTIVA. Your learning experience
              will grow here.
            </p>
            <button
              className="dashboard-primary"
              onClick={() => setActiveTab("Dashboard")}
            >
              Return to dashboard →
            </button>
          </section>
        )}
      </section>
    </main>
  );
}

function App() {
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [selectedLevel, setSelectedLevel] = useState("Beginner");
  const [selectedGoal, setSelectedGoal] = useState("Personal growth");
  const [onboarding, setOnboarding] = useState(false);
  const [step, setStep] = useState(0);
  const [isDashboard, setIsDashboard] = useState(false);

  const startOnboarding = () => {
    setStep(0);
    setOnboarding(true);
  };

  const closeOnboarding = () => setOnboarding(false);

  const nextStep = () => setStep((current) => Math.min(current + 1, 4));
  const previousStep = () => setStep((current) => Math.max(current - 1, 0));

  if (onboarding) {
    return (
      <main className="onboarding">
        <header className="onboarding-header">
          <a className="brand" href="#" onClick={closeOnboarding}>
            <span className="brand-mark">L</span>
            <span>
              LINGOTIVA<span className="brand-dot">.</span>
            </span>
          </a>
          <button className="onboarding-close" onClick={closeOnboarding}>
            Exit ✕
          </button>
        </header>

        <div className="onboarding-container">
          <div className="onboarding-progress">
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${step * 25}%` }}
              />
            </div>
            <span>STEP {step + 1} OF 5</span>
          </div>

          {step === 0 && (
            <section className="onboarding-panel">
              <div className="onboarding-symbol">🌍</div>
              <span className="section-label">WELCOME TO LINGOTIVA</span>
              <h1>Your world is waiting.</h1>
              <p>
                Let's create a learning journey that fits your ambitions, your
                interests and your pace.
              </p>
              <button className="primary-cta" onClick={nextStep}>
                Let's get started <span>→</span>
              </button>
              <small>No account required. Start learning freely.</small>
            </section>
          )}

          {step === 1 && (
            <section className="onboarding-panel">
              <span className="section-label">STEP 01 · LANGUAGE</span>
              <h1>What would you like to learn?</h1>
              <p>Choose the language you want to explore first.</p>

              <div className="onboarding-options language-options">
                {languages.map((language) => (
                  <button
                    type="button"
                    key={language.name}
                    className={`onboarding-option ${
                      selectedLanguage === language.name ? "chosen" : ""
                    }`}
                    onClick={() => setSelectedLanguage(language.name)}
                  >
                    <span className="option-flag">{language.country}</span>
                    <span className="option-details">
                      <strong>{language.name}</strong>
                      <small>{language.learners}</small>
                    </span>
                    <span className="option-check">
                      {selectedLanguage === language.name ? "✓" : ""}
                    </span>
                  </button>
                ))}
              </div>

              <button className="primary-cta" onClick={nextStep}>
                Continue <span>→</span>
              </button>
            </section>
          )}

          {step === 2 && (
            <section className="onboarding-panel">
              <span className="section-label">STEP 02 · YOUR LEVEL</span>
              <h1>Where are you right now?</h1>
              <p>Choose the level that best describes your current ability.</p>

              <div className="onboarding-options">
                {levels.map((level, index) => (
                  <button
                    type="button"
                    key={level}
                    className={`onboarding-option level-option ${
                      selectedLevel === level ? "chosen" : ""
                    }`}
                    onClick={() => setSelectedLevel(level)}
                  >
                    <span className="level-number">0{index + 1}</span>
                    <strong>{level}</strong>
                    <span className="option-check">
                      {selectedLevel === level ? "✓" : ""}
                    </span>
                  </button>
                ))}
              </div>

              <button className="primary-cta" onClick={nextStep}>
                Continue <span>→</span>
              </button>
            </section>
          )}

          {step === 3 && (
            <section className="onboarding-panel">
              <span className="section-label">STEP 03 · YOUR GOAL</span>
              <h1>What inspires you to learn?</h1>
              <p>Your goal will help us shape your learning journey.</p>

              <div className="onboarding-options">
                {goals.map((goal, index) => (
                  <button
                    type="button"
                    key={goal}
                    className={`onboarding-option level-option ${
                      selectedGoal === goal ? "chosen" : ""
                    }`}
                    onClick={() => setSelectedGoal(goal)}
                  >
                    <span className="goal-icon">
                      {["✈", "🎓", "💼", "✦"][index]}
                    </span>
                    <strong>{goal}</strong>
                    <span className="option-check">
                      {selectedGoal === goal ? "✓" : ""}
                    </span>
                  </button>
                ))}
              </div>

              <button className="primary-cta" onClick={nextStep}>
                Build my learning path <span>→</span>
              </button>
            </section>
          )}

          {step === 4 && (
            <section className="onboarding-panel final-panel">
              <div className="onboarding-symbol">✦</div>
              <span className="section-label">YOUR JOURNEY STARTS HERE</span>
              <h1>Your learning path is ready.</h1>
              <p>Here is your personalized starting point.</p>

              <div className="learning-summary">
                <div>
                  <small>YOUR LANGUAGE</small>
                  <strong>
                    {
                      languages.find((item) => item.name === selectedLanguage)
                        ?.country
                    }{" "}
                    {selectedLanguage}
                  </strong>
                </div>
                <div>
                  <small>YOUR LEVEL</small>
                  <strong>{selectedLevel}</strong>
                </div>
                <div>
                  <small>YOUR GOAL</small>
                  <strong>{selectedGoal}</strong>
                </div>
              </div>

              <button
                className="primary-cta"
                onClick={() => {
                  setOnboarding(false);
                  setIsDashboard(true);
                }}
              >
                Explore LINGOTIVA <span>→</span>
              </button>
              <small>
                You can create an account later to save your progress.
              </small>
            </section>
          )}

          {step > 0 && (
            <button className="back-button" onClick={previousStep}>
              ← Go back
            </button>
          )}
        </div>

        <footer className="onboarding-footer">
          LINGOTIVA · Learn beyond borders.
        </footer>
      </main>
    );
  }

  if (isDashboard) {
    return (
      <Dashboard
        language={selectedLanguage}
        level={selectedLevel}
        goal={selectedGoal}
        onExit={() => setIsDashboard(false)}
      />
    );
  }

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
          <button className="signup-button" onClick={startOnboarding}>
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
            <button className="primary-cta" onClick={startOnboarding}>
              Start learning <span>↗</span>
            </button>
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

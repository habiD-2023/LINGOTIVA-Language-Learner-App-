import React from "react";
import { languages, levels, goals } from "../data/languages";

interface OnboardingPageProps {
  selectedLanguage: string;
  setSelectedLanguage: (language: string) => void;
  selectedLevel: string;
  setSelectedLevel: (level: string) => void;
  selectedGoal: string;
  setSelectedGoal: (goal: string) => void;
  onComplete: () => void;
  onClose: () => void;
}

function OnboardingPage({
  selectedLanguage,
  setSelectedLanguage,
  selectedLevel,
  setSelectedLevel,
  selectedGoal,
  setSelectedGoal,
  onComplete,
  onClose,
}: OnboardingPageProps) {
  const [step, setStep] = React.useState(0);

  const nextStep = () => {
    setStep((current) => Math.min(current + 1, 4));
  };

  const previousStep = () => {
    setStep((current) => Math.max(current - 1, 0));
  };

  return (
    <main className="onboarding">
      <header className="onboarding-header">
        <a
          className="brand"
          href="#"
          onClick={(event) => {
            event.preventDefault();
            onClose();
          }}
        >
          <span className="brand-mark">L</span>
          <span>
            LINGOTIVA<span className="brand-dot">.</span>
          </span>
        </a>

        <button className="onboarding-close" onClick={onClose}>
          Exit ✕
        </button>
      </header>

      <div className="onboarding-container">
        <div className="onboarding-progress">
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${step * 25}%` }} />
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

            <button className="primary-cta" onClick={onComplete}>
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

export default OnboardingPage;

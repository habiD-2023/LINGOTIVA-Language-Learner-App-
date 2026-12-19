import { useState } from "react";
import "./App.css";

import HomePage from "./pages/HomePage";
import OnboardingPage from "./pages/OnboardingPage";
import DashboardPage from "./pages/DashboardPage";

function App() {
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [selectedLevel, setSelectedLevel] = useState("Beginner");
  const [selectedGoal, setSelectedGoal] = useState("Personal growth");

  const [onboarding, setOnboarding] = useState(false);
  const [isDashboard, setIsDashboard] = useState(false);

  const startOnboarding = () => {
    setOnboarding(true);
  };

  const closeOnboarding = () => {
    setOnboarding(false);
  };

  const completeOnboarding = () => {
    setOnboarding(false);
    setIsDashboard(true);
  };

  const exitDashboard = () => {
    setIsDashboard(false);
  };

  if (onboarding) {
    return (
      <OnboardingPage
        selectedLanguage={selectedLanguage}
        setSelectedLanguage={setSelectedLanguage}
        selectedLevel={selectedLevel}
        setSelectedLevel={setSelectedLevel}
        selectedGoal={selectedGoal}
        setSelectedGoal={setSelectedGoal}
        onComplete={completeOnboarding}
        onClose={closeOnboarding}
      />
    );
  }

  if (isDashboard) {
    return (
      <DashboardPage
        language={selectedLanguage}
        level={selectedLevel}
        goal={selectedGoal}
        onExit={exitDashboard}
      />
    );
  }

  return (
    <HomePage
      selectedLanguage={selectedLanguage}
      onLanguageSelect={setSelectedLanguage}
      onStart={startOnboarding}
    />
  );
}

export default App;

import { useEffect, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

import "./App.css";

import HomePage from "./pages/HomePage";
import AuthPage from "./pages/AuthPage";
import OnboardingPage from "./pages/OnboardingPage";
import DashboardPage from "./pages/DashboardPage";

import { auth, db } from "./lib/firebase";
import { logoutUser } from "./lib/auth";

function App() {
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [selectedLevel, setSelectedLevel] = useState("Beginner");
  const [selectedGoal, setSelectedGoal] = useState("Personal growth");

  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [onboarding, setOnboarding] = useState(false);
  const [isDashboard, setIsDashboard] = useState(false);

  // CHECK FIREBASE LOGIN SESSION

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      setIsDashboard(false);

      if (!user) {
        setOnboarding(false);
        setIsLoading(false);
        return;
      }

      try {
        const profileRef = doc(db, "users", user.uid);
        const profileSnapshot = await getDoc(profileRef);

        if (profileSnapshot.exists()) {
          const profile = profileSnapshot.data();

          setSelectedLanguage(profile.language || "English");
          setSelectedLevel(profile.level || "Beginner");
          setSelectedGoal(profile.goal || "Personal growth");

          setOnboarding(profile.onboardingCompleted !== true);
        } else {
          setOnboarding(true);
        }
      } catch (error) {
        console.error("Could not load user profile:", error);
        setOnboarding(true);
      }

      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // COMPLETE ONBOARDING

  const completeOnboarding = async () => {
    if (!currentUser) return;

    try {
      await setDoc(
        doc(db, "users", currentUser.uid),
        {
          uid: currentUser.uid,
          name: currentUser.displayName || "",
          email: currentUser.email || "",
          language: selectedLanguage,
          level: selectedLevel,
          goal: selectedGoal,
          onboardingCompleted: true,
          updatedAt: serverTimestamp(),
        },
        { merge: true },
      );

      setOnboarding(false);
      setIsDashboard(true);
    } catch (error) {
      console.error("Could not save onboarding information:", error);
      alert("Your learning preferences could not be saved. Please try again.");
    }
  };

  // LOG OUT

  const handleLogout = async () => {
    await logoutUser();
    setIsDashboard(false);
    setOnboarding(false);
    setShowAuth(false);
  };

  // LOADING SCREEN

  if (isLoading) {
    return (
      <div className="auth-page">
        <div className="auth-form-panel">
          <h2>LINGOTIVA</h2>
          <p>Preparing your learning space...</p>
        </div>
      </div>
    );
  }

  // ONBOARDING

  if (currentUser && onboarding) {
    return (
      <OnboardingPage
        selectedLanguage={selectedLanguage}
        setSelectedLanguage={setSelectedLanguage}
        selectedLevel={selectedLevel}
        setSelectedLevel={setSelectedLevel}
        selectedGoal={selectedGoal}
        setSelectedGoal={setSelectedGoal}
        onComplete={completeOnboarding}
        onClose={() => {
          setOnboarding(false);
          setIsDashboard(true);
        }}
      />
    );
  }

  // DASHBOARD

  if (currentUser && isDashboard) {
    return (
      <DashboardPage
        language={selectedLanguage}
        level={selectedLevel}
        goal={selectedGoal}
        onExit={handleLogout}
        userName={currentUser.displayName || "Learner"}
        userEmail={currentUser.email || ""}
      />
    );
  }

  // AUTHENTICATION

  if (showAuth && !currentUser) {
    return <AuthPage initialMode={authMode} />;
  }

  // LANDING PAGE

  return (
    <HomePage
      selectedLanguage={selectedLanguage}
      onLanguageSelect={setSelectedLanguage}
      onStart={() => {
        setAuthMode("register");
        setShowAuth(true);
      }}
      onLogin={() => {
        setAuthMode("login");
        setShowAuth(true);
      }}
    />
  );
}

export default App;

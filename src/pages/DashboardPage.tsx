import { useState } from "react";

import { languages } from "../data/languages";
import { courseData } from "../data/courses";

import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/DashboardHeader";
import CourseCard from "../components/CourseCard";

interface DashboardPageProps {
  language: string;
  level: string;
  goal: string;
  onExit: () => void;
  userName: string;
  userEmail: string;
}

function getCEFRLevel(level: string) {
  const levelMap: Record<string, string> = {
    Beginner: "A1 – A2",
    Elementary: "A2 – B1",
    Intermediate: "B1 – B2",
    Advanced: "C1 – C2",
  };

  return levelMap[level] || "A1 – A2";
}

function DashboardPage({
  language,
  level,
  goal,
  onExit,
  userName,
  userEmail,
}: DashboardPageProps) {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [startedCourses, setStartedCourses] = useState<string[]>([]);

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

  const changeTab = (tab: string) => {
    setActiveTab(tab);
    setSelectedCourse(null);
  };

  return (
    <main className="dashboard">
      <Sidebar
        activeTab={activeTab}
        onTabChange={changeTab}
        onExit={onExit}
        userName={userName}
        userEmail={userEmail}
      />

      <section className="dashboard-main">
        <DashboardHeader title={activeTab} userName={userName} />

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
                  {courseData.map((course) => (
                    <CourseCard
                      key={course.name}
                      course={course}
                      recommended={course.name === language}
                      started={startedCourses.includes(course.name)}
                      level={level}
                      onView={setSelectedCourse}
                    />
                  ))}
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

export default DashboardPage;

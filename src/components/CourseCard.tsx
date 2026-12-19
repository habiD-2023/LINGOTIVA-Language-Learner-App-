
import type { Course } from "../data/courses";

interface CourseCardProps {
  course: Course;
  recommended: boolean;
  started: boolean;
  level: string;
  onView: (courseName: string) => void;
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

function CourseCard({
  course,
  recommended,
  started,
  level,
  onView,
}: CourseCardProps) {
  return (
    <article
      className={`course-card ${
        recommended ? "recommended-course" : ""
      }`}
    >
      <div className="course-card-top">
        <span className="course-flag">{course.country}</span>

        {recommended && (
          <span className="recommended-label">RECOMMENDED</span>
        )}
      </div>

      <span className="course-category">{course.category}</span>

      <h3>{course.name}</h3>
      <p>{course.description}</p>

      <div className="course-meta">
        <span>{getCEFRLevel(level)}</span>
        <span>{course.lessons} planned lessons</span>
      </div>

      <div className="course-card-footer">
        <span className="course-status">
          {started ? "● Started" : "○ Not started"}
        </span>

        <button
          className="course-view-button"
          onClick={() => onView(course.name)}
        >
          View course →
        </button>
      </div>
    </article>
  );
}

export default CourseCard;

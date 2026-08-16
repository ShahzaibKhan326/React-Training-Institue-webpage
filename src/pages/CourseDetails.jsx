import courses from "../data/courses";
import { useParams, useNavigate } from "react-router-dom";

import LevelBadge from "../components/LevelBadge";
import CourseStatus from "../components/CourseStatus";

import "../styles/CourseDetails.css";

function CourseDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const course = courses.find(
    course => course.id === Number(id)
  );

  if (!course) {
    return (
      <main className="course-not-found">
        <h1>Course Not Found</h1>
        <button onClick={() => navigate("/courses")}>
          Back To Courses
        </button>
      </main>
    );
  }

  return (
    <main className="course-details-page">

      <section className="course-details">

        <div className="course-details-content">

          <p className="course-label">
            Course Details
          </p>

          <h1>{course.name}</h1>

          <p className="course-description">
            {course.description}
          </p>

          <div className="course-meta">
            <p>
              Duration: {course.duration}
            </p>

            <LevelBadge level={course.level} />

            <CourseStatus status={course.status} />
          </div>

          <div className="course-actions">

            {course.status === "Available" ? (
              <button className="enroll-button">
                Enroll Now
              </button>
            ) : (
              <button
                className="enroll-button"
                disabled
              >
                Coming Soon
              </button>
            )}

            <button
              className="back-button"
              onClick={() => navigate("/courses")}
            >
              Back To Courses
            </button>

          </div>

        </div>

      </section>

    </main>
  );
}

export default CourseDetails;
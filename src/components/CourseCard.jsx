import { useNavigate } from "react-router-dom";
import LevelBadge from "./LevelBadge";
import CourseStatus from "./CourseStatus";

function CourseCard({ course }){
  
  const navigate = useNavigate();

  return <article className="course-card">
    <h2>{course.name}</h2>
    <p>{course.description}</p>
    <p className="duration">
      Duration: {course.duration}</p>

    <div className="course-meta">
    <LevelBadge level={course.level} />
    <CourseStatus status={course.status} />
    </div>

    <button onClick={() => navigate(`/courses/${course.id}`)}>View Details</button>
  </article>
}

export default CourseCard;
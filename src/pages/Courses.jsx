import courses from "../data/courses";
import CourseCard from "../components/CourseCard";
import "../styles/courses.css";

function Courses() {
  return (
    <main className="courses-page">

      <section className="courses-header">
        <h1>Our Courses</h1>
        <p>
          Explore our practical, career-focused courses
          and start building valuable skills.
        </p>
      </section>

      <section className="courses-grid">
        {courses.map(course => (
          <CourseCard
            key={course.id}
            course={course}
          />
        ))}
      </section>

    </main>
  );
}

export default Courses;
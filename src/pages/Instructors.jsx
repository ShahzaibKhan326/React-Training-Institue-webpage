import instructors from "../data/instructors";
import InstructorCard from "../components/InstructorCard";

import "../styles/Instructors.css";

function Instructors() {
  return (
    <main className="instructors-page">

      <section className="instructors-header">
        <h1>Our Instructors</h1>
        <p>
          Learn from experienced professionals who are
          passionate about helping students grow.
        </p>
      </section>

      <section className="instructors-grid">
        {instructors.map(instructor => (
          <InstructorCard
            key={instructor.id}
            instructor={instructor}
          />
        ))}
      </section>

    </main>
  );
}

export default Instructors;
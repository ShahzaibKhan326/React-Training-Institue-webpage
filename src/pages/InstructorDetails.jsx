import { useParams, useNavigate } from "react-router-dom";
import instructors from "../data/instructors";

import "../styles/InstructorDetail.css";

function InstructorDetail() {

  const { id } = useParams();
  const navigate = useNavigate();

  const instructor = instructors.find(
    instructor => instructor.id === Number(id)
  );

  if (!instructor) {
    return (
      <main className="instructor-not-found">
        <h1>Instructor Not Found</h1>

        <button onClick={() => navigate("/instructors")}>
          Back To Instructors
        </button>
      </main>
    );
  }

  return (
    <main className="instructor-detail-page">

      <section className="instructor-detail">

        <div className="instructor-detail-avatar">
          {instructor.name.charAt(0)}
        </div>

        <div className="instructor-detail-content">

          <p className="instructor-label">
            Instructor Profile
          </p>

          <h1>{instructor.name}</h1>

          <p className="instructor-specialization">
            {instructor.specialization}
          </p>

          <div className="instructor-info">

            <div>
              <span>Experience</span>
              <strong>{instructor.experience} Years</strong>
            </div>

            <div>
              <span>Specialization</span>
              <strong>{instructor.specialization}</strong>
            </div>

          </div>

          <button
            className="back-button"
            onClick={() => navigate("/instructors")}
          >
            Back To Instructors
          </button>

        </div>

      </section>

    </main>
  );
}

export default InstructorDetail;
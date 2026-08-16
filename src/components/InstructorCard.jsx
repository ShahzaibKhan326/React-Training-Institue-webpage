import { useNavigate } from "react-router-dom";

function InstructorCard({ instructor }) {

  const navigate = useNavigate();

  return (
    <article className="instructor-card">

      <div className="instructor-avatar">
        {instructor.name.charAt(0)}
      </div>

      <h2>{instructor.name}</h2>

      <p className="specialization">
        {instructor.specialization}
      </p>

      <p className="experience">
        {instructor.experience} years experience
      </p>

      <button
        onClick={() =>
          navigate(`/instructors/${instructor.id}`)
        }
      >
        View Details
      </button>

    </article>
  );
}

export default InstructorCard;
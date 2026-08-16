import { useNavigate } from "react-router-dom";

import "../styles/NotFound.css";

function NotFound() {

  const navigate = useNavigate();

  return (
    <main className="not-found">

      <div className="not-found-content">

        <p className="error-code">404</p>

        <h1>Page Not Found</h1>

        <p>
          Sorry, the page you are looking for doesn't exist
          or may have been moved.
        </p>

        <button onClick={() => navigate("/")}>
          Back To Home
        </button>

      </div>

    </main>
  );
}

export default NotFound;
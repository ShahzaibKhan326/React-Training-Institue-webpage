import Footer from "../components/Footer"

import { useNavigate } from "react-router-dom"

import "../styles/home.css"


function Home()
{

  const navigate = useNavigate()

  return(

   <main>

    <section className="hero">
      <h1>Build you Future With Us</h1>
      <p>
        Learn practical skills from experienced instructors 
        and prepare youself for the professional world
      </p>
      <button onClick={() => navigate("/courses")}>Explore Courses</button>
    </section>

    <section className="why-us">
      <h2>Why Choose Us?</h2>
       
       <div className="benefit-grid">
      <article className="benefit">
        <h3>Practical learning</h3>
        <p>Hands-on training</p>
      </article>

      <article className="benefit">
        <h3>Experienced Instructors</h3>
        <p>Learn from professional</p>
      </article>

      <article className="benefit">
        <h3>Career-Focuesed Training</h3>
        <p>Skills designed for the job market</p>
      </article>
    </div>
    </section>

    <section className="cta">
      <h2>Ready to Start learning?</h2>
      <p>Start building you skills with us today.</p>
      <button onClick={() => navigate("/courses")}>View Courses</button>
    </section>

    
   </main> 
   
  )
}

export default Home
import "../styles/about.css"

function About(){
  return <main className="about-page">
    <section className="about-intro">
      <h1>About Our Institute</h1>
      <p>We provide practical and career-focused training to help students develop professional skills.</p>
    </section>

    <section className="about-section">
      <h2>Our Mission</h2>
      <p>Our mission is to provide high-quality education and practical skills for today's technology industry.</p>
    </section>

    <section className="about-section">
      <h2>Our Vision</h2>
      <p>Our vision is to become a trusted institute for professional education and career development.</p>
    </section>

    <section className="about-section">
      <h2>Why Students Choose Us</h2>
      <ul>
        <li>Experienced Instructors</li>
        <li>Practical Learning</li>
        <li>Career-Focused Courses</li>
        <li>Modern Learning Environment</li>
      </ul>
    </section>

    <section className="stats-section">
    <h2>Our Statistics</h2>

    <div className="stats-grid">

      <div className="stat">
        <h3>5000+</h3>
        <p>Students</p>
      </div>

      <div className="stat">
        <h3>20+</h3>
        <p>Courses</p>
      </div>

      <div className="stat">
        <h3>30+</h3>
        <p>Instructors</p>
      </div>

      <div className="stat">
        <h3>10+</h3>
        <p>Years of Experience</p>
      </div>

    </div>
  </section>
    
  </main>


}
export default About;
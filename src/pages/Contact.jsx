import "../styles/Contact.css";

function Contact() {
  return (
    <main className="contact-page">

      <section className="contact-header">
        <h1>Contact Us</h1>
        <p>
          Have a question about our courses?
          We'd love to hear from you.
        </p>
      </section>

      <section className="contact-content">

        <div className="contact-info">

          <h2>Get In Touch</h2>

          <p>
            Contact us for course information,
            admissions, or any other questions.
          </p>

          <div className="contact-item">
            <span>Email</span>
            <strong>info@traininginstitute.com</strong>
          </div>

          <div className="contact-item">
            <span>Phone</span>
            <strong>+92 300 1234567</strong>
          </div>

          <div className="contact-item">
            <span>Address</span>
            <strong>Karachi, Pakistan</strong>
          </div>

        </div>


        <form className="contact-form">

          <h2>Send Us a Message</h2>

          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              placeholder="Your name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              rows="5"
              placeholder="Your message"
            />
          </div>

          <button type="submit">
            Send Message
          </button>

        </form>

      </section>

    </main>
  );
}

export default Contact;
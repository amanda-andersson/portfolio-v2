import './Contact.scss'

const email = 'hello.amandaandersson@gmail.com'
const emailLink = `mailto:${email}`

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <h2 data-reveal="heading" id="contact-title">Contact.</h2>
      <div className="contact__intro" data-reveal="group">
        <p className="contact__label">HAVE SOMETHING IN MIND? /</p>
        <a className="contact__statement" href={emailLink} aria-label="Let's talk, Email Amanda Andersson">
          Let's talk
          <svg className="contact__smiley" viewBox="0 0 64 64" aria-hidden="true">
            <path d="M37 5C21 1 5 13 4 30S15 60 32 60C49 61 61 47 60 30C59 15 48 5 33 4" />
            <path d="M23 22l-.5 6M41 21l.4 6" strokeWidth="4" />
            <path d="M17 37C22 52 43 53 48 35" />
          </svg>
          <svg className="contact__arrow" viewBox="0 0 64 64" aria-hidden="true">
            <path d="M5 59 58 6 M12 6 H58 V52" />
          </svg>
        </a>
        <p className="contact__description">
          Open to internship opportunities, creative collaborations and new connections.
        </p>
      </div>
      <ul className="contact__details">
        <li data-reveal="group"><a href={emailLink}>{email}</a></li>
        <li data-reveal="group">
          <a href="https://github.com/amanda-andersson" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </li>
        <li data-reveal="group">
          <a
            href="https://www.linkedin.com/in/amanda-andersson-b0780b404/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </li>
      </ul>
    </section>
  )
}

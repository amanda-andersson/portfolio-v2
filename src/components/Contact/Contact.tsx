import './Contact.scss'

const email = 'hello.amandaandersson@gmail.com'
const emailLink = `mailto:${email}`

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Contact.</h2>
      <div className="contact__intro">
        <p className="contact__label">HAVE SOMETHING IN MIND? /</p>
        <a className="contact__statement" href={emailLink} aria-label="Let's talk. Email Amanda Andersson">
          Let's talk.
          <svg viewBox="0 0 64 64" aria-hidden="true">
            <path d="M5 59 58 6 M12 6 H58 V52" />
          </svg>
        </a>
        <p className="contact__description">
          Open to internship opportunities, creative collaborations and new connections.
        </p>
      </div>
      <ul className="contact__details">
        <li><a href={emailLink}>{email}</a></li>
        <li>
          <a href="https://github.com/amanda-andersson" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </li>
        <li>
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

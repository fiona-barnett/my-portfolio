import "./Contact.css";
import linkedinLogo from "../assets/images/linkedin-logo.png";
import emailLogo from "../assets/images/email-logo.png";
import githubLogo from "../assets/images/github-logo.png";

function Contact() {
  const socials = [
    {
      name: "LinkedIn",
      image: linkedinLogo,
      url: "https://linkedin.com/in/fiona-e-barnett",
    },
    {
      name: "febarnett3@gmail.com",
      image: emailLogo,
      url: "mailto:febarnett3@gmail.com",
    },
    {
      name: "Github",
      image: githubLogo,
      url: "https://github.com/febarnett3",
    },
  ];

  return (
    <section id="contact">
      <h2>Contact</h2>
      <div className="contact-grid">
        {socials.map((social, index) => (
          <a
            key={index}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <img src={social.image} alt={social.name} />
            <p>{social.name}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Contact;

import "./About.css";
import pythonLogo from "../assets/images/python-logo.png";
import cLogo from "../assets/images/c-logo.png";
import mysqlLogo from "../assets/images/mysql-logo.png";
import htmlLogo from "../assets/images/html-logo.png";
import cssLogo from "../assets/images/css-logo.svg";
import jsLogo from "../assets/images/js-logo.webp";
import profilePic from "../assets/images/me-pic.jpeg";
import riderLogo from "../assets/images/rider-logo.png";
import vscodeLogo from "../assets/images/vscode-logo.png";

function About() {
  const languages = [
    { name: "Python", image: pythonLogo },
    { name: "C#", image: cLogo },
    { name: "MySQL", image: mysqlLogo },
    { name: "Javascript", image: jsLogo },
    { name: "HTML", image: htmlLogo },
    { name: "CSS", image: cssLogo },
    { name: "VSCode", image: vscodeLogo },
    { name: "Jet Brains Rider", image: riderLogo },
  ];

  return (
    <section id="about">
      <div className="about-container">
        <h2>About</h2>
        <div className="about-grid">
          <img className="profile-pic" src={profilePic} />
          <p>
            Hi! I’m a senior Computer Science student at BYU–Idaho, currently
            residing in Rexburg, Idaho. I grew up in Southeastern Indiana and
            spent my high school years in St. George, Utah. I love exploring new
            things in technology, and this website is my first project using
            React, which I taught myself along the way. I’m currently seeking an
            internship where I can apply my skills, continue learning, and
            contribute to real-world projects.
          </p>
        </div>
        <h3>I'm familiar with...</h3>
        <div className="language-grid">
          {languages.map((lang, index) => (
            <div className="language-card" key={index}>
              <img src={lang.image} alt={lang.name} />
              <p>{lang.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;

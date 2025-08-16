import scenicImg from "../assets/images/centru-brasov.jpg"; // notice the ../ to go up one folder
import "./Hero.css";

function Hero() {
  return (
    <section
      className="hero-section"
      style={{ backgroundImage: `url(${scenicImg})` }}
    >
      <div className="hero-text">
        <h1>Fiona Barnett</h1>
        <p>
          Senior Computer Science major passionate about coding and exploring
          new ideas.
        </p>
      </div>
    </section>
  );
}

export default Hero;

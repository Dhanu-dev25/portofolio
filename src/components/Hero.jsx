import { portfolioData } from "../data/portfolioData";

function Hero() {
  return (
    <section id="hero" className="hero container">
      <div className="hero-intro">
        <h1>{portfolioData.name}</h1>
        <h2>{portfolioData.role}</h2>
        <p style={{marginTop:'.75rem'}} className="muted">{portfolioData.about}</p>
        <div style={{marginTop:'.9rem',display:'flex',gap:'.6rem',alignItems:'center'}}>
          <a className="btn" href="#contact">Hire Me</a>
          <a className="btn secondary" href="/Perfect%20resume%20(1).pdf" target="_blank" rel="noreferrer">Download Resume</a>
        </div>
      </div>
      <div className="hero-visual">
        <img src="/file_00000000c1a87208b4161268c814bff8%20(1).png" alt="profile" className="avatar float-anim" />
      </div>
    </section>
  );
}

export default Hero;
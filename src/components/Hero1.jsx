import "./Hero1.css";
import barberImage from "./images/barber.png";


function LocationIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13 9-10 9-10 9 3 9 10z"></path>
      <circle cx="12" cy="10" r="3"></circle>
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-16.5V2a2 2 0 0 1 2.18-2h3a2 2 0 0 1 2 1.72 12.8 12.8 0 0 0 3.75 7.39 12.8 12.8 0 0 0 6.25 8.61A2 2 0 0 1 22 16.92z"></path>
    </svg>
  );
}

function Hero1() {
  return (
    <>
      <header className="navbar">
        <div className="logo">Logo</div>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#team">Our Team</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-left">
          <p className="hero-welcome">Welcome to</p>
          <h1 className="hero-title">
            Barbershop in
            <br />
            Manhattan
            <br />
            <span>New York</span>
          </h1>
          <div className="hero-info">
            <div className="hero-info-row">
              <LocationIcon />
              <span>254 W 27ST ST, NEW YORK, NY 10001</span>
            </div>
            <div className="hero-info-row">
              <PhoneIcon />
              <span>(212) 123-4567</span>
            </div>
          </div>
          <button className="btn-primary">Book Online</button>
        </div>
        <img className="hero-image" src={barberImage} alt="Barber" />
      </section>
    </>
  );
}

export default Hero1;

import React from 'react'
import './Hero3.css'
import barber3 from './images/barber2.png';
import scissor2 from './images/scissors2.png';
import razor2 from './images/razor2.png';
import beard2 from './images/beard2.png';
import kid2 from './images/kid2.png';

function Hero3() {
  return (
    <>
      <section className="services-dark">
        <h2 className="services-dark-title">Barbershop Services</h2>
        <div className="services-dark-grid">
          <img
            className="services-dark-img"
            src={barber3}
            alt="barber"
          />
          <div className="services-dark-cards">
            {[
              { label: "Hair Cut", icon: <img src={scissor2} alt="Scissors" /> },
              { label: "Shaving", icon: <img src={razor2} alt="Razor" /> },
              { label: "Beard Trim", icon: <img src={beard2} alt="Beard" /> },
              { label: "Kids Haircut", icon: <img src={kid2} alt="Kids" /> },
            ].map((s) => (
              <div className="service-dark-card" key={s.label}>
                <div
                  className="service-dark-icon"
                  style={{ filter: "invert(1)" }}
                >
                  {s.icon}
                </div>
                <span className="service-dark-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero3
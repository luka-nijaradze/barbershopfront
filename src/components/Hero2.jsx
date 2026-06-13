import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Hero2.css'
import whyBg from './images/whyBg.png';

function Hero2() {
  const navigate = useNavigate();
  return (
    <>
      <section className="why-section">
        <img
          className="why-bg"
          src={whyBg}
          alt="barber background"
        />
        <div className="why-content">
          <div className="why-left">
            <h2 className="why-title">Why choose us?</h2>
            <p className="why-subtitle">
              In addition, there 5 more reasons why men prefer Manhattan
              Barbershop N.Y.C.
            </p>
            <ul className="why-list">
              <li>Always welcoming environment</li>
              <li>Our masters focus on the quality</li>
              <li>We value both the time and the money of our clients</li>
              <li>
                We work only with high-quality, hypoallergenic premium products
              </li>
              <li>
                All surfaces and tools are cleaned, disinfected before and after
                using
              </li>
            </ul>
          </div>

          <div className="hours-card">
            <div className="hours-title">Working Hours</div>
            <div className="hours-list">
              {[
                ["Sunday", "10 AM – 5 PM"],
                ["Monday", "9 AM – 7PM"],
                ["Tuesday", "8AM – 8PM"],
                ["Wednesday", "8AM – 8PM"],
                ["Thursday", "8AM – 8PM"],
                ["Friday", "8AM – 7PM"],
                ["Saturday", "9AM – 6PM"],
              ].map(([day, hrs]) => (
                <div className="hours-row" key={day}>
                  <span className="day">{day}</span>
                  <span>{hrs}</span>
                </div>
              ))}
            </div>
            <button className="btn-book-white" onClick={() => navigate("/book")}>Book Online</button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero2
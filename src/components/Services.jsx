import React from 'react'
import './Services.css'
import scissorsIcon from './images/scissors.png';
import beardIcon from './images/beard.png';
import razorIcon from './images/razor.png';
import kidIcon from './images/kid.png';

function Services() {
  return (
    <div className="services-strip">
      {[
        { icon: <img src={scissorsIcon} alt="Scissors" />, label: "Regular Haircut" },
        { icon: <img src={beardIcon} alt="Beard" />, label: "Men's Facial" },
        { icon: <img src={razorIcon} alt="Razor" />, label: "Royal Shave" },
        { icon: <img src={kidIcon} alt="Kids" />, label: "Kids Haircut" },
      ].map((s) => (
        <div className="service-card" key={s.label}>
          <div className="service-icon">{s.icon}</div>
          <span className="service-label">{s.label}</span>
        </div>
      ))}
    </div>
  );
}

export default Services
import React from 'react'
import './Pricing.css'

function Pricing() {
      const services = [
        ["Regular Haircut", "$34+"],
        ["Royal Shave", "$35+"],
        ["Haircut + Royal Shave", "$60+"],
        ["Haircut + Beard Trim", "$65+"],
        ["Beard Trim Machine", "$23+"],
        ["Beard + Facial", "$55+"],
        ["Haircut and Facial", "$50+"],
        ["Men's Facial", "$25+"],
      ];

      const leftColumn = services.filter((_, index) => index % 2 === 0);
      const rightColumn = services.filter((_, index) => index % 2 === 1);
  return (
    <>
      <section className="pricing-section">
        <h2 className="section-title">Our Pricing</h2>

        <div className="pricing-columns">
          <div className="pricing-col">
            {leftColumn.map(([name, price]) => (
              <div className="pricing-item" key={name}>
                <span className="pricing-name">{name}</span>
                <span className="pricing-price">{price}</span>
              </div>
            ))}
          </div>

          <div className="pricing-col">
            {rightColumn.map(([name, price]) => (
              <div className="pricing-item" key={name}>
                <span className="pricing-name">{name}</span>
                <span className="pricing-price">{price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Pricing
import "./Footer.css";

function ScissorsIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <line x1="20" y1="4" x2="8.12" y2="15.88" />
      <line x1="14.47" y1="14.48" x2="20" y2="20" />
      <line x1="8.12" y1="8.12" x2="12" y2="12" />
    </svg>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-col">
          <div className="footer-logo">
            <ScissorsIcon />
            <span>Blade & Co.</span>
          </div>
          <p className="footer-tagline">
            Premium barbershop in the heart of Manhattan. Walk in or book online.
          </p>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <p>254 W 27ST ST</p>
          <p>New York, NY 10001</p>
          <p className="footer-phone">(212) 123-4567</p>
          <p className="footer-email">hello@bladeandco.com</p>
        </div>

        <div className="footer-col">
          <h4>Hours</h4>
          <p>Mon–Fri: 8AM – 8PM</p>
          <p>Saturday: 9AM – 6PM</p>
          <p>Sunday: 10AM – 5PM</p>
        </div>

        <div className="footer-col footer-map-col">
          <h4>Find Us</h4>
          <div className="footer-map">
            <iframe
              title="barbershop location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.966309591936!2d-73.9945!3d40.7489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ0JzU2LjAiTiA3M8KwNTknNDAuMiJX!5e0!3m2!1sen!2sus!4v1"
              width="100%"
              height="160"
              style={{ border: 0, borderRadius: 8 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Blade & Co. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;

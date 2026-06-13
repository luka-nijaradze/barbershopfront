import { useState, useRef, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Hero1 from "./components/Hero1";
import Services from "./components/Services";
import Hero2 from "./components/Hero2";
import Pricing from "./components/Pricing";
import Hero3 from "./components/Hero3";
import Footer from "./components/Footer";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import BookOnline from "./pages/BookOnline";
import Appointments from "./pages/Appointments";
import "./App.css";

function ScissorsLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <line x1="20" y1="4" x2="8.12" y2="15.88" />
      <line x1="14.47" y1="14.48" x2="20" y2="20" />
      <line x1="8.12" y1="8.12" x2="12" y2="12" />
    </svg>
  );
}

function Layout({ children }) {
  const { user, signout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="app-layout">
      <header className="navbar">
        <Link to="/" className="logo">
          <ScissorsLogo />
          <span>Blade & Co.</span>
        </Link>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/book">Book Online</Link>
          {user ? (
            <div className="nav-user-wrap" ref={menuRef}>
              <span className="nav-user" onClick={() => setMenuOpen(!menuOpen)}>
                {user.name} ▾
              </span>
              {menuOpen && (
                <div className="nav-dropdown">
                  <Link to="/appointments" onClick={() => setMenuOpen(false)}>Your Appointments</Link>
                  <button onClick={() => { signout(); setMenuOpen(false); }}>Sign Out</button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/signin">Sign In</Link>
              <Link to="/signup">Sign Up</Link>
            </>
          )}
        </nav>
      </header>

      <main className="app-main">
        {children}
      </main>

      <Footer />
    </div>
  );
}

function Home() {
  return (
    <>
      <Hero1 />
      <Services />
      <Hero2 />
      <Pricing />
      <Hero3 />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout><Home /></Layout>} />
      <Route path="/signin" element={<Layout><SignIn /></Layout>} />
      <Route path="/signup" element={<Layout><SignUp /></Layout>} />
      <Route path="/book" element={<Layout><BookOnline /></Layout>} />
      <Route path="/appointments" element={<Layout><Appointments /></Layout>} />
    </Routes>
  );
}

export default App;

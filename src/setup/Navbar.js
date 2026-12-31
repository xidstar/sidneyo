import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CgMenuRight, CgClose } from "react-icons/cg";
import Logo from './img/so-logo.webp';


const Navbar = () => {

  const [showMenu, setShowMenu] = useState(false);
  const location = useLocation();

  // React Router doesn't scroll to #anchors by itself
  useEffect(() => {
    if (location.hash !== '#contact') return;
    const timer = setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    return () => clearTimeout(timer);
  }, [location]);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  }
  return (

    <nav className="top-nav container-fluid">
      <div className="container wrap logo">
        <Link to="/"><img src={Logo} alt="Sidney Oluoch, home"></img></Link>
        <button className="menu-icon" aria-label="Menu" aria-expanded={showMenu} onClick={() => toggleMenu()}>
          {showMenu ? <CgClose /> : <CgMenuRight />}
        </button>
      </div>

      <nav className={`${showMenu ? "global-nav show-menu" : "global-nav"}`}>
        <ul>
          <li><Link to="/" onClick={() => setShowMenu(false)}>HOME</Link></li>
          <li><Link to="/projects#projectsTop" onClick={() => setShowMenu(false)}>PROJECTS</Link></li>
          <li><Link to="/about#aboutTop" onClick={() => setShowMenu(false)}>ABOUT ME</Link></li>
          <li><Link to="/#contact" onClick={() => setShowMenu(false)}>CONTACT</Link></li>
        </ul>
      </nav>
    </nav>
  )
}

export default Navbar;

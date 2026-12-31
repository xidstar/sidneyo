import React from 'react';
import { FaRegEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";
import { Link } from 'react-router-dom';
import Logo from './img/so-logo.webp';

function Footer() {
  var d = new Date();
  var newYear = d.getFullYear();

  return (
    <footer>
      <div>
        <Link to="/"><img src={Logo} alt=""></img></Link>
      </div>
      <div>
        <p>sidneyo, ©{newYear}</p>
      </div>
      <div>
        <a aria-label="Email" href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=sidneyo254@gmail.com" target="_blank" rel="noreferrer">
          <FaRegEnvelope />
        </a>
        <a aria-label="LinkedIn" href="https://www.linkedin.com/in/sidney-oluoch" target="_blank" rel="noreferrer">
          <FaLinkedin />
        </a>
        <a aria-label="GitHub" href="https://github.com/xidstar" target="_blank" rel="noreferrer">
          <FaGithub />
        </a>
      </div>
    </footer>
  )
}

export default Footer;
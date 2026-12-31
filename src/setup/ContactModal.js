import React from 'react';
import { useGlobalContext } from './context'
import { TiTimes, TiSocialInstagram, TiSocialGithub, TiSocialLinkedin } from "react-icons/ti";
import { FaRegEnvelope } from "react-icons/fa";
import ContactForm from './ContactForm';

const Modal = () => {
  const { isModalOpen, closeModal } = useGlobalContext();
  return (
    <div className={`${isModalOpen ? 'modal-overlay show-modal' : 'modal-overlay'}`}>
      <div className="modal-container">
        <div className="modal-content">
          <button className="close" aria-label="Close contact form" onClick={closeModal}><TiTimes /></button>
          <div className="mail">
            <ContactForm />
            <span></span>
            <div className="social">
            <a aria-label="LinkedIn" href="https://www.linkedin.com/in/sidney-oluoch" target="_blank" rel="noreferrer"><TiSocialLinkedin /></a>
            <a aria-label="GitHub" href="https://github.com/xidstar" target="_blank" rel="noreferrer"><TiSocialGithub /></a>
            <a aria-label="Instagram" href="https://www.instagram.com/xidstar/" target="_blank" rel="noreferrer"><TiSocialInstagram /></a>
            <a aria-label="Email" href="https://mail.google.com/mail/?view=cm&fs=1&to=sidneyo254@gmail.com" target="_blank" rel="noreferrer"><FaRegEnvelope /></a>
          </div>
          </div>
          
        </div>
      </div>
    </div>
  )
}

export default Modal;
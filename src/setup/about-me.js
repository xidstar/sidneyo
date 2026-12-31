import React from "react";
import AboutBg from "./About-Bg";
import 'animate.css'

function AboutMe() {
  
  return (
    <section id="aboutMe">
      <div className="pj-info aboutme-p">
        <div className="category"><span>01</span> ABOUT ME</div>
      </div>

      <AboutBg />

      <div className="container">
        <div class="section-header jobs-header">
            <h3>"Hi, I'm Sid!"</h3>
        </div>
        <p>I'm a creative front end developer with a keen focus on interactivity, motion design and building appealing web experiences. 
          I believe in crafting web experiences that are not just clean, functional and intuitive, but also captivating.</p>
      </div>
    </section>
  )
}

export default AboutMe;
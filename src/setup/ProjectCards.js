import React from 'react';
import projectsInfo from './ProjectsInfo';
import Clouds from './clouds';
import { HiOutlineArrowRight} from "react-icons/hi";

const ProjectCards = () => {
  return (
    <section id="case-studies" className='case-studies apps'>
      <div className="pj-info">
        <div className="category"><span>02</span> APPS</div>
      </div>
      <div className="container case-study-container">
        <ul>
          {projectsInfo.map((pj, id) => {
            const {category, name, url, description, index} = pj;

            return (
              <li key={id}>
                <a href={url} key={index} target="_blank" rel="noreferrer">
                  <HiOutlineArrowRight />
                  <h3>{category}</h3>
                  <h4>{name}</h4>
                  <p>{description}</p>
                </a>
              </li>
            )
          })}
      </ul>
      </div>
      <a href="https://github.com/xidstar" target="_blank" className="more-pjs" aria-label="See more projects" rel="noreferrer">See more</a>
      <Clouds />
    </section>
  )
}


export default ProjectCards;


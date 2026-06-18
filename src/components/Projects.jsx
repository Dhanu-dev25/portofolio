import React from 'react'
import { portfolioData } from '../data/portfolioData'

export default function Projects(){
  return (
    <section id="projects" className="projects container">
      <div className="section-card">
        <div className="section-title"><h3>Projects</h3></div>
        <div className="projects-list">
          {portfolioData.projects.map((p, i) => (
            <div className="project-item" key={i}>
              <strong>{p.title}</strong>
              <p style={{margin:'.5rem 0 0'}}>{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

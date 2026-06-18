import React from 'react'
import { portfolioData } from '../data/portfolioData'

export default function Skills(){
  return (
    <section id="skills" className="skills container">
      <div className="section-card">
        <div className="section-title"><h3>Skills</h3></div>
        <div className="skills-list">
          {portfolioData.skills.map((s, i) => (
            <span className="skill-chip" key={i}>{s}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

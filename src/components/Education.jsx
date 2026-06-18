import React from 'react'
import { portfolioData } from '../data/portfolioData'

export default function Education(){
  return (
    <section className="education container">
      <div className="section-card">
        <div className="section-title"><h3>Education</h3></div>
        <div className="education-list">
          {portfolioData.education.map((ed, idx) => (
            <div key={idx} className="">
              <strong>{ed.degree} — {ed.college}</strong>
              <div style={{color:'#6b7280'}}>{ed.year} • {ed.cgpa}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

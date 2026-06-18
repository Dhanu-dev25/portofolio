import React from 'react'
import { portfolioData } from '../data/portfolioData'

export default function Certifications(){
  return (
    <section className="certifications container">
      <div className="section-card">
        <div className="section-title"><h3>Certifications</h3></div>
        <ul>
          {portfolioData.certifications.map((c, i) => (
            <li key={i}>{c}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

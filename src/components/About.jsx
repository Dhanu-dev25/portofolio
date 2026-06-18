import React from 'react'
import { portfolioData } from '../data/portfolioData'

export default function About(){
  return (
    <section id="about" className="about container">
      <div className="section-card">
        <div className="section-title"><h3>About</h3></div>
        <p>{portfolioData.about}</p>
      </div>
    </section>
  )
}

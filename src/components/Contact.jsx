import React from 'react'
import { portfolioData } from '../data/portfolioData'

export default function Contact(){
  const c = portfolioData.contact
  return (
    <section id="contact" className="contact container">
      <div className="section-card">
        <div className="section-title"><h3>Contact</h3></div>
        <div className="contact-item">Email: <a href={`mailto:${c.email}`}>{c.email}</a></div>
        <div className="contact-item">Phone: {c.phone}</div>
        <div className="contact-item">Location: {c.location}</div>
      </div>
    </section>
  )
}

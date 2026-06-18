import React from 'react'
import { portfolioData } from '../data/portfolioData'

export default function Navbar(){
  return (
    <header className="navbar">
      <div className="container">
        <div className="brand">{portfolioData.name}</div>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  )
}

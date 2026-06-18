import React from 'react'
import { portfolioData } from '../data/portfolioData'

export default function Footer(){
  return (
    <footer className="footer">
      <div className="container">
        <div>{portfolioData.name} — {new Date().getFullYear()}</div>
      </div>
    </footer>
  )
}

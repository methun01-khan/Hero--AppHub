import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Header(){
  return (
    <header className="site-header">
      <div className="inner">
        <a className="logo" href="/">🔷 HERO.IO</a>
        <nav className="nav-links">
          <NavLink to="/" end className={({isActive})=>isActive? 'active':''}>Home</NavLink>
          <NavLink to="/apps" className={({isActive})=>isActive? 'active':''}>Apps</NavLink>
          <NavLink to="/installation" className={({isActive})=>isActive? 'active':''}>Installation</NavLink>
          <a className="btn-figma" href="https://github.com/" target="_blank" rel="noreferrer">Contribute</a>
        </nav>
      </div>
    </header>
  )
}

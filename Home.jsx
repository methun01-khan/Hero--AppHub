import React from 'react'
import apps from '../data/apps.json'
import { useNavigate } from 'react-router-dom'

function AppCard({app,onClick}){
  return (
    <div className="app-card" onClick={onClick}>
      <img alt={app.title} src={app.image || 'https://via.placeholder.com/400x240?text=App'} />
      <div style={{marginTop:8,fontWeight:600}}>{app.title}</div>
      <div className="meta"><span>⬇ {Math.round(app.downloads/1000000)}M</span><span>⭐ {app.ratingAvg}</span></div>
    </div>
  )
}

export default function Home(){
  const navigate = useNavigate()
  const top = apps.slice(0,8)
  return (
    <div className="page-container">
      <div className="banner">
        <h1>We Build Productive Apps</h1>
        <p>Crafting apps to make everyday life simpler and more productive.</p>
        <div className="store-buttons">
          <a href="https://play.google.com" target="_blank" rel="noreferrer">Play Store</a>
          <a href="https://www.apple.com/app-store/" target="_blank" rel="noreferrer">App Store</a>
        </div>
      </div>

      <div className="states">
        <div className="state-card">Trusted By Millions<br/><strong>29.6M</strong></div>
        <div className="state-card">Total Reviews<br/><strong>906K</strong></div>
        <div className="state-card">Active Apps<br/><strong>132+</strong></div>
      </div>

      <h3 style={{marginTop:20}}>Trending Apps</h3>
      <div className="apps-grid">
        {top.map(a=> <AppCard key={a.id} app={a} onClick={()=>navigate(`/apps/${a.id}`)} />)}
      </div>
      <div style={{textAlign:'center',marginTop:16}}>
        <button onClick={()=>navigate('/apps')} className="btn-figma">Show All</button>
      </div>
    </div>
  )
}

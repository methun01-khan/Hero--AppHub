import React, {useState, useMemo} from 'react'
import appsData from '../data/apps.json'
import {useNavigate} from 'react-router-dom'

function AppCard({app,onClick}){
  return (
    <div className="app-card" onClick={onClick}>
      <img alt={app.title} src={app.image || 'https://via.placeholder.com/400x240?text=App'} />
      <div style={{marginTop:8,fontWeight:600}}>{app.title}</div>
      <div className="meta"><span>⬇ {Math.round(app.downloads/1000000)}M</span><span>⭐ {app.ratingAvg}</span></div>
    </div>
  )
}

export default function AllApps(){
  const [query,setQuery] = useState('')
  const [sort,setSort] = useState('')
  const navigate = useNavigate()

  const filtered = useMemo(()=>{
    const q = query.trim().toLowerCase()
    let list = appsData.filter(a=> a.title.toLowerCase().includes(q))
    if(sort==='high-low') list = [...list].sort((a,b)=>b.downloads-a.downloads)
    if(sort==='low-high') list = [...list].sort((a,b)=>a.downloads-b.downloads)
    return list
  },[query,sort])

  return (
    <div className="page-container">
      <h2>Our All Applications</h2>
      <p>Explore all apps on the market developed by us.</p>

      <div className="search-row">
        <div>{filtered.length} Apps Found</div>
        <div style={{display:'flex',gap:8}}>
          <select value={sort} onChange={e=>setSort(e.target.value)}>
            <option value="">Sort By</option>
            <option value="high-low">High-Low</option>
            <option value="low-high">Low-High</option>
          </select>
          <input type="search" placeholder="search Apps" value={query} onChange={e=>setQuery(e.target.value)} />
        </div>
      </div>

      {filtered.length===0 ? (
        <div style={{padding:40,textAlign:'center'}}>No App Found</div>
      ) : (
        <div className="apps-grid" style={{marginTop:12}}>
          {filtered.map(a=> <AppCard key={a.id} app={a} onClick={()=>navigate(`/apps/${a.id}`)} />)}
        </div>
      )}
    </div>
  )
}

import React, {useEffect, useState, useMemo} from 'react'
import {useParams, useNavigate} from 'react-router-dom'
import appsData from '../data/apps.json'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function formatRatingsForChart(ratings){
  return ratings.map(r=>({name:r.name,value:r.count}))
}

export default function AppDetails(){
  const {id} = useParams()
  const navigate = useNavigate()
  const app = appsData.find(a=> String(a.id)===String(id))
  const [installed,setInstalled] = useState(false)

  useEffect(()=>{
    const list = JSON.parse(localStorage.getItem('installed')||'[]')
    setInstalled(list.some(x=> String(x.id)===String(id)))
  },[id])

  if(!app) return (
    <div className="page-container">
      <h2>App Not Found</h2>
      <p>The requested app does not exist.</p>
      <button onClick={()=>navigate('/apps')} className="btn-figma">Go Back</button>
    </div>
  )

  function handleInstall(){
    const list = JSON.parse(localStorage.getItem('installed')||'[]')
    if(list.some(x=>x.id===app.id)){
      setInstalled(true)
      return
    }
    const next = [...list, {id:app.id, title: app.title, downloads: app.downloads, size: app.size}]
    localStorage.setItem('installed', JSON.stringify(next))
    setInstalled(true)
    toast.success('App installed')
  }

  return (
    <div className="page-container">
      <div style={{display:'flex',gap:24,alignItems:'flex-start'}}>
        <img src={app.image || 'https://via.placeholder.com/300x300?text=App'} style={{width:220,height:220,objectFit:'cover',borderRadius:12,background:'#e5e7eb'}}/>
        <div style={{flex:1}}>
          <h2>{app.title}</h2>
          <div style={{display:'flex',gap:12,alignItems:'center'}}>
            <div>⬇ {Math.round(app.downloads/1000000)}M</div>
            <div>⭐ {app.ratingAvg}</div>
            <div>{app.reviews.toLocaleString()} reviews</div>
          </div>
          <div style={{marginTop:12}}>
            <button className={`installed-btn ${installed? 'disabled':''}`} onClick={handleInstall} disabled={installed}>{installed? 'Installed':'Install Now ('+app.size+' MB)'}</button>
          </div>
        </div>
      </div>

      <h3 style={{marginTop:28}}>Ratings</h3>
      <div style={{height:240}}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={formatRatingsForChart(app.ratings)} layout="vertical">
            <XAxis type="number" />
            <YAxis dataKey="name" type="category" />
            <Tooltip />
            <Bar dataKey="value" fill="#f59e0b" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <h3 style={{marginTop:20}}>Description</h3>
      <p style={{color:'#334155'}}>{app.description}</p>

      <ToastContainer position="bottom-right" />
    </div>
  )
}

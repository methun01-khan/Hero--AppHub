import React, {useEffect, useState} from 'react'
import { toast, ToastContainer } from 'react-toastify'

export default function Installed(){
  const [installed, setInstalled] = useState([])

  useEffect(()=>{
    const list = JSON.parse(localStorage.getItem('installed')||'[]')
    setInstalled(list)
  },[])

  function uninstall(id){
    const next = installed.filter(a=>a.id!==id)
    localStorage.setItem('installed', JSON.stringify(next))
    setInstalled(next)
    toast.info('App uninstalled')
  }

  return (
    <div className="page-container">
      <h2>Your Installed Apps</h2>
      <p>Explore all installed apps.</p>
      <div style={{marginTop:12}}>
        {installed.length===0 && <div>No apps installed yet.</div>}
        {installed.map(a=> (
          <div key={a.id} style={{display:'flex',alignItems:'center',gap:12,background:'#fff',padding:12,borderRadius:8,marginBottom:8}}>
            <div style={{width:64,height:64,background:'#e5e7eb',borderRadius:8}} />
            <div style={{flex:1}}>
              <div style={{fontWeight:600}}>{a.title}</div>
              <div style={{color:'#6b7280'}}>⬇ {Math.round(a.downloads/1000000)}M · {a.size} MB</div>
            </div>
            <div>
              <button className="installed-btn" onClick={()=>uninstall(a.id)}>Uninstall</button>
            </div>
          </div>
        ))}
      </div>
      <ToastContainer position="bottom-right" />
    </div>
  )
}

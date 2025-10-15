import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function NotFound(){
  const navigate = useNavigate()
  return (
    <div className="page-container" style={{textAlign:'center',padding:48}}>
      <h2>Oops, page not found!</h2>
      <p>The page you are looking for is not available.</p>
      <div style={{marginTop:16}}>
        <button className="btn-figma" onClick={()=>navigate('/')}>Go Back!</button>
      </div>
    </div>
  )
}

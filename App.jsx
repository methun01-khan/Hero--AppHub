import React from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import AllApps from './pages/AllApps'
import AppDetails from './pages/AppDetails'
import Installed from './pages/Installed'
import NotFound from './pages/NotFound'
import Header from './components/Header'
import Footer from './components/Footer'

export default function App(){
  return (
    <div className="app-root">
      <Header />
      <main className="page-container">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/apps" element={<AllApps/>} />
          <Route path="/apps/:id" element={<AppDetails/>} />
          <Route path="/installation" element={<Installed/>} />
          <Route path="*" element={<NotFound/>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

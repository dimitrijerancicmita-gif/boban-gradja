import { useState } from 'react'
import Footer from './Footer.jsx'
import Navigacija from './Navigacija.jsx'
import Body from './Body.jsx'
import { Routes, Route } from 'react-router-dom'
import Kontakt from './Kontakt.jsx'
import Onama from './Onama.jsx'

function App() {
  return (
    <>
      <Navigacija/>
      <Routes>
        <Route path="/" element={<Body/>}/>
        <Route path="/onama" element={<Onama/>}/>
        <Route path="/kontakt" element={<Kontakt/>}/>
      </Routes> 
      <Footer/>
    </>
  )
}


export default App

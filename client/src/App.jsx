import React from 'react'
import Services from './Pages/Services'
import Footer from './Components/Footer'
import Navbar from './Components/Navbar'
import {Routes, Route } from 'react-router-dom'
import { Home } from 'lucide-react'


const App = () => {
  return (
    <>
      <Navbar/>
      <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/services/:id" element={<Services />} />
      </Routes>
      <Footer/>
    </>
  )
}

export default App

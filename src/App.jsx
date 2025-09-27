import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from './components/home';
import Footer from './components/footer'
import HowItWorks from './components/howitworks'

const App = () => {
  return (
    <div>
    <LandingPage/>
    <HowItWorks/>
    <Footer/>
    </div>
    // <Router>
    //   <Routes>
        
    //     <Route path="/" element={<LandingPage />} />
    //     <Route path="/tips" element={<TipsHome />} />
    //     {/* Add routes for Home, Explore, Dashboard if needed */}
    //   </Routes>
    // </Router>
  )
}

export default App


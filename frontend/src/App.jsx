import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import '../../Styles/scss/main.scss';
import { Navbar } from './components/navbar/Navbar'
import { Home } from './components/Home/Home';
import { Quiz } from './components/Quiz/Quiz';
import {Login} from './components/Login/Login';
import { QuizComponent } from './components/Quiz/QuizComponent'; // Keep this one!

function App() {

  return (
    <div className='body-bg'>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quiz" element={<Quiz />} /> {/* Quiz Home - Language Selection */}
          <Route path="/login" element={<Login />} />    
          <Route 
            path="/:language/:level" 
            element={<QuizComponent />} 
          />

          {/* 2. THE REDIRECT ROUTE (Simplified Logic) */}
          {/* This handles navigation coming from the QuizHome component, 
             which only navigates to /html, /css, or /javascript, and forces it to Level 1.
             We place this AFTER the dynamic route for correct routing precedence. */}
          <Route 
            path="/:language" 
            element={<Navigate to=":language/1" replace />} 
          />
        </Routes>
      </Router>
    </div>
  )
}

export default App
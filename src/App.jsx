import React from 'react'
import MoviesPage from './pages/MoviesPage';
import MovieDetails from './pages/MovieDetails';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  

  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<MoviesPage />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>
    </Router>
    </>
  )
}

export default App

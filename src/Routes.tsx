import React from 'react'
import { Routes as RouterRoutes, Route } from 'react-router-dom'
import { Link } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Footer from './components/Footer'
import Tegnologies from "./pages/Tegnologies"

const Routes = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container">
          <Link className="navbar-brand" to="/">
            <i className="fas fa-code me-2"></i>
            <strong>J</strong>ason
          </Link>
          <div className="navbar-nav">
            <Link className="nav-link" to="/">Home</Link>
            <Link className="nav-link" to="/about">About me</Link>
            <Link className="nav-link" to="/contact">Contact</Link>
            <Link className="nav-link" to="/technologies">Technologies</Link>
          </div>
        </div>
      </nav>

      <RouterRoutes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/technologies" element={<Tegnologies />} />
      </RouterRoutes>

        <Footer />
    </>
  )
}
export default Routes

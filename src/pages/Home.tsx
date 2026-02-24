import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="bg-light py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h1 className="display-4 fw-bold">Hola, soy Jason</h1>
              <p className="lead text-muted mt-4 mb-4">
                Desarrollador web fullstack apasionado por crear soluciones digitales innovadoras.
              </p>
              <Link to="/contact" className="btn btn-primary btn-lg">
                Contactarme
              </Link>
            </div>
            <div className="col-md-6 text-center">
              <i className="fas fa-code fa-8x text-primary"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container my-5">
        <h2 className="mb-5 text-center">Mis Especialidades</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card border-0 shadow-sm text-center p-4">
              <i className="fas fa-react fa-3x text-primary mb-3"></i>
              <h5>Frontend</h5>
              <p className="text-muted">React, TypeScript, Bootstrap</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-0 shadow-sm text-center p-4">
              <i className="fas fa-server fa-3x text-primary mb-3"></i>
              <h5>Backend</h5>
              <p className="text-muted">Node.js, Express, Bases de datos</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-0 shadow-sm text-center p-4">
              <i className="fas fa-tools fa-3x text-primary mb-3"></i>
              <h5>Herramientas</h5>
              <p className="text-muted">Git, API REST, Arquitectura</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home

import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/footer.css'


const Footer = () => {
  return (
    <footer className="footer-custom mt-5">
      <div className="container py-5">
        <div className="row g-4 mb-5">
          {/* Navegación */}
          <div className="col-md-4">
            <h5 className="text-white fw-bold mb-4">Navegación</h5>
            <ul className="list-unstyled">
              <li className="mb-3">
                <Link to="/" className="footer-link">
                  <i className="fas fa-home fa-fw me-2"></i>Home
                </Link>
              </li>
              <li className="mb-3">
                <Link to="/about" className="footer-link">
                  <i className="fas fa-user fa-fw me-2"></i>Sobre mí
                </Link>
              </li>
              <li className="mb-3">
                <Link to="/contact" className="footer-link">
                  <i className="fas fa-envelope fa-fw me-2"></i>Contacto
                </Link>
              </li>
              <li className="mb-3">
                <Link to="/technologies" className="footer-link">
                  <i className="fas fa-code fa-fw me-2"></i>Tecnologías
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div className="col-md-4">
            <h5 className="text-white fw-bold mb-4">Contacto</h5>
            <ul className="list-unstyled">
              <li className="mb-3">
                <a href="mailto:tu@email.com" className="footer-link">
                  <i className="fas fa-envelope fa-fw me-2"></i>jason.moyabre.es@gmail.com
                </a>
              </li>
              <li className="mb-3">
                <a href="tel:+50686232314" className="footer-link">
                  <i className="fas fa-phone fa-fw me-2"></i>+506 8623 2314
                </a>
              </li>
              <li className="mb-3">
                <a href="#" className="footer-link">
                  <i className="fas fa-map-marker-alt fa-fw me-2"></i>Costa Rica
                </a>
              </li>
            </ul>
          </div>

          {/* Redes Sociales */}
          <div className="col-md-4">
            <h5 className="text-white fw-bold mb-4">Sígueme</h5>
            <div className="social-links">
              <a href="https://github.com/jasonmoyaB" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-github"></i>
              </a>
              <a href="https://www.linkedin.com/in/jason-moya-brns/" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-secondary mb-4" />

        {/* Copyright */}
        <div className="text-center">
          <p className="text-muted mb-0">
            © {new Date().getFullYear()} Jason - Desarrollador Web. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

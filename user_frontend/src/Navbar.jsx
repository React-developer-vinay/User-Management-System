import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext'

const Navbar = () => {
  const { isAuthenticated, user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">

        
        <Link className="navbar-brand fw-bold" to="/">
          USER-MANAGEMENT
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

       
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto text-center">

            {isAuthenticated && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/">
                    <i className="bi bi-people-fill"></i> Users
                  </NavLink>
                </li>

                {isAdmin && (
                  <>
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/addpage">
                        <i className="bi bi-plus-circle"></i> Add User
                      </NavLink>
                    </li>

                    <li className="nav-item">
                      <NavLink className="nav-link text-danger" to="/admin-panel">
                        <i className="bi bi-shield-lock"></i> Admin Panel
                      </NavLink>
                    </li>
                  </>
                )}

                <li className="nav-item">
                  <span className="nav-link text-warning">
                    <i className="bi bi-person-circle"></i> {user?.name || 'User'}
                  </span>
                </li>

                {isAdmin && (
                  <li className="nav-item">
                    <span className="nav-link">
                      <span className="badge bg-danger">
                        <i className="bi bi-shield-check"></i> ADMIN
                      </span>
                    </span>
                  </li>
                )}

                <li className="nav-item">
                  <button 
                    className="nav-link btn btn-link text-danger"
                    onClick={handleLogout}
                    style={{ border: 'none', cursor: 'pointer' }}
                  >
                    <i className="bi bi-box-arrow-right"></i> Logout
                  </button>
                </li>
              </>
            )}

            {!isAuthenticated && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link btn btn-success text-white ms-2" to="/register">
                    <i className="bi bi-person-plus"></i> Register
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link btn btn-primary text-white ms-2" to="/login">
                    <i className="bi bi-box-arrow-in-right"></i> Login
                  </NavLink>
                </li>
              </>
            )}

          </ul>
        </div>

      </div>
    </nav>
  )
}

export default Navbar


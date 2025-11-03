import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar({ currentUser }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">Mini Blog!</Link>
        <div className="navbar-nav ms-auto">
          {currentUser ? (
            <span className="navbar-text text-white me-3">
              {currentUser.name}
            </span>
          ) : (
            <Link className="nav-link" to="/login">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}

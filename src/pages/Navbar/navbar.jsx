import React from 'react';
import { NavLink } from 'react-router-dom';
import Profile from '../../assets/profile.svg';

const Navbar = () => {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', backgroundColor: 'white' }}>
      {/* Logo et nom de l'application */}
      <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
        Stock Prediction
      </div>

      {/* Menu de navigation */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
      <NavLink
        to="/"
        style={({ isActive }) => ({
          fontSize: '18px',
          fontWeight: isActive ? 'bold' : 'normal',
          color: isActive ? '#4F46E5' : '#6B7280',
          textDecoration: 'none',
        })}        
        >
         Accueil 
        </NavLink>
      </div>

      {/* Profil */}
      <div>
        <img src={Profile} alt="Profile" style={{ height: '40px', width: '40px' }} />
      </div>
    </div>
  );
};

export default Navbar;

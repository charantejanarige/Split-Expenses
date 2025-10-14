// src/components/Navbar.js
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <button className="toggle-btn" onClick={toggleSidebar}>
        {isOpen ? '⬅' : '➡'}
      </button>

      {isOpen && (
        <div className="sidebar-content">
          <h2 className="logo">💸 SplitExpense</h2>
          <nav>
            <NavLink to="/" activeclassname="active">Home</NavLink>
            <NavLink to="/add-expense" activeclassname="active">Add Expense</NavLink>
            <NavLink to="/groups" activeclassname="active">Groups</NavLink>
            <NavLink to="/login" activeclassname="active">Login</NavLink>
            <NavLink to="/signup" activeclassname="active">Signup</NavLink>
          </nav>
        </div>
      )}
    </div>
  );
};

export default Navbar;

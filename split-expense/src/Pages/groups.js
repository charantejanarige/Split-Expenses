import React from 'react';
import '../styles/groups.css';

const Groups = () => {
  const groups = [
    { name: 'Friends Trip', members: 4 },
    { name: 'Office Lunch', members: 6 },
    { name: 'Roommates', members: 3 },
  ];

  return (
    <div className="groups-container">
      <h2>Your Groups</h2>
      <div className="group-list">
        {groups.map((group, index) => (
          <div key={index} className="group-card">
            <h3>{group.name}</h3>
            <p>{group.members} members</p>
            <button>View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Groups;

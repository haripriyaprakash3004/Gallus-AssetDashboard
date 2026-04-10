import React from 'react';

const StatCard = ({ label, value, type }) => {
  return (
    <div className={`stat-card ${type}`}>
      <p className="stat-label">{label}</p>
      <h3 className="stat-value">{value || 0}</h3>
    </div>
  );
};

export default StatCard;
import React from 'react';

const InfoCard = ({ icon, title, value, unit, description }) => {
  return (
    <div className="info-card">
      <div className="card-header">
        {icon}
        <span className="card-title">{title}</span>
      </div>
      <div className="card-body">
        <p className="card-value">
          {value} <span className="card-unit">{unit}</span>
        </p>
        {description && <p className="card-description">{description}</p>}
      </div>
    </div>
  );
};
export default InfoCard;
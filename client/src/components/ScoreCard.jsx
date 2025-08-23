import React from 'react';

function ScoreCard({ title, value }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      padding: '1rem',
      borderRadius: '8px',
      width: '150px',
      textAlign: 'center'
    }}>
      <h3>{title}</h3>
      <p>{value}%</p>
    </div>
  );
}

export default ScoreCard;
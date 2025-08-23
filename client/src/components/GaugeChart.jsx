import React from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

function GaugeChart({ value }) {
  return (
    <div style={{ width: 200, marginBottom: '2rem' }}>
      <CircularProgressbar
        value={value}
        text={`${value}%`}
        styles={buildStyles({
          textColor: '#333',
          pathColor: '#4caf50',
          trailColor: '#eee',
        })}
      />
    </div>
  );
}

export default GaugeChart;
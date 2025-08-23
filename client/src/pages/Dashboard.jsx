import React, { useEffect, useState } from 'react';
import axios from '../services/api'; // Axios instance with baseURL
import GaugeChart from '../components/GaugeChart';
import ScoreCard from '../components/ScoreCard';

function Dashboard() {
  const [score, setScore] = useState(null);

  // ✅ Use actual MongoDB _id from /student/seed response
  const studentId = '68a9bfdb55bd8eb3cbd7f076';

  useEffect(() => {
    axios.get(`/score/${studentId}`)
      .then(res => setScore(res.data))
      .catch(err => {
        console.error('Error fetching score:', err);
        setScore(null); // fallback
      });
  }, [studentId]);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>AGH Readiness Dashboard</h1>

      {score ? (
        <>
          <GaugeChart value={score.readiness || 0} />

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <ScoreCard title="Aptitude" value={score.aptitude || 0} />
            <ScoreCard title="Coding" value={score.coding || 0} />
            <ScoreCard title="Resume" value={score.resume || 0} />
            <ScoreCard title="Interview" value={score.interview || 0} />
          </div>

          <div style={{ marginTop: '2rem' }}>
            <h3>Improvement Plan</h3>
            <ul>
              {(score.plan || []).map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <p>Loading score...</p>
      )}
    </div>
  );
}

export default Dashboard;
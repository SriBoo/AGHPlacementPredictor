import { useEffect, useState } from "react";
import { getStudent, getHistory } from "../services/api";
import { useParams, Link } from "react-router-dom";
import Gauge from "../components/Gauge";

export default function Dashboard() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    getStudent(id).then(({ data }) => setStudent(data));
    getHistory(id).then(({ data }) => setHistory(data));
  }, [id]);

  if (!student) return <p style={{ padding: 24 }}>Loading...</p>;

  const boxes = [
    ["Aptitude", student.aptitude],
    ["Coding", student.coding],
    ["Resume", student.resume],
    ["Mock Interview", student.mockInterview]
  ];

  return (
    <div style={{ maxWidth: 900, margin: "24px auto", padding: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <h2>Placement Readiness Dashboard</h2>
        <Link to="/">+ New Student</Link>
      </div>

      <div style={{ marginBottom: 12, opacity: 0.8 }}>
        <b>{student.name}</b> • {student.email}
      </div>

      <Gauge value={student.readinessScore} />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginTop: 16 }}>
        {boxes.map(([label, val]) => (
          <div key={label} style={{ border: "1px solid #eee", borderRadius: 10, padding: 12 }}>
            <div style={{ fontSize: 12, opacity: 0.7 }}>{label}</div>
            <div style={{ fontSize: 20, fontWeight: 700 }}>{val}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 24, padding: 12, background: "#fafafa", borderRadius: 10 }}>
        <h4>Improvement Plan</h4>
        <ul>
          {student.improvementPlan.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
      </div>

      {history?.length > 0 && (
        <div style={{ marginTop: 24 }}>
          <h4>History</h4>
          <ul>
            {history.map(h => (
              <li key={h._id} style={{ opacity: 0.85 }}>
                {new Date(h.createdAt).toLocaleString()} — Score {h.snapshot.readinessScore}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

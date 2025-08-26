import { useState } from "react";
import { createStudent, computeReadiness } from "../services/api";
import Gauge from "../components/Gauge";
import { useNavigate } from "react-router-dom";

const init = { name: "", email: "", aptitude: 0, coding: 0, resume: 0, mockInterview: 0 };

export default function NewStudent() {
  const [form, setForm] = useState(init);
  const [preview, setPreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const nav = useNavigate();

  const handle = (e) => {
    const { name, value } = e.target;
    const v = ["aptitude","coding","resume","mockInterview"].includes(name) ? Number(value) : value;
    setForm((s) => ({ ...s, [name]: v }));
  };

  const onPreview = async (e) => {
    e.preventDefault();
    const { data } = await computeReadiness(form);
    setPreview(data);
  };

  const onSave = async () => {
    setSaving(true);
    try {
      const { data } = await createStudent(form);
      nav(`/dashboard/${data._id}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: 720, margin: "24px auto" }}>
      <h2>New Student – Placement Readiness</h2>
      <form className="grid" style={{ gap: 12 }} onSubmit={onPreview}>
        <input name="name" placeholder="Name" value={form.name} onChange={handle} required />
        <input name="email" placeholder="Email" value={form.email} onChange={handle} required />

        <div className="grid" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12 }}>
          {["aptitude","coding","resume","mockInterview"].map((k) => (
            <div key={k}>
              <label style={{ display:"block", fontSize:12, opacity:.8 }}>{k}</label>
              <input
                type="number" name={k} min={0} max={100}
                value={form[k]} onChange={handle} required
              />
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          <button type="submit">Preview Readiness</button>
          <button type="button" onClick={onSave} disabled={!preview || saving}>
            {saving ? "Saving..." : "Save Student"}
          </button>
        </div>
      </form>

      {preview && (
        <div style={{ marginTop: 24 }}>
          <Gauge value={preview.readinessScore} />
          <h4>Improvement Plan</h4>
          <ul>
            {preview.improvementPlan.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}

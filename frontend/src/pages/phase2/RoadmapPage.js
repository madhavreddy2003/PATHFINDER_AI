import React, { useState } from 'react';
import { fetchRoadmap } from '../../api';
import Phase2PageShell from '../../components/phase2/Phase2PageShell';

const inputStyle = {
  width: '100%',
  boxSizing: 'border-box',
  padding: 10,
  borderRadius: 6,
  border: '1px solid #475569',
  background: '#0f172a',
  color: '#f1f5f9',
  marginBottom: 12,
};

const btnStyle = {
  padding: '10px 18px',
  borderRadius: 6,
  border: 'none',
  background: '#0891b2',
  color: '#fff',
  fontWeight: 600,
  cursor: 'pointer',
};

const phaseBox = {
  marginTop: 16,
  padding: 12,
  borderRadius: 8,
  background: '#1e293b',
  border: '1px solid #334155',
  fontSize: 14,
};

/**
 * Phase 4 — Build a learning roadmap (priority skills + foundation / intermediate / advanced).
 */
export default function RoadmapPage() {
  const [profile, setProfile] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [jd, setJd] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setData(null);
    try {
      const res = await fetchRoadmap(profile, jobTitle, jd);
      setData(res);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  const renderPhase = (title, items) => (
    <div style={phaseBox} key={title}>
      <strong style={{ color: '#22d3ee' }}>{title}</strong>
      <ul style={{ margin: '8px 0 0 18px' }}>
        {(items || []).length === 0 ? (
          <li style={{ color: '#64748b' }}>None</li>
        ) : (
          items.map((r) => (
            <li key={r.skill} style={{ marginBottom: 6 }}>
              {r.skill}{' '}
              <span style={{ color: '#94a3b8' }}>
                (w={r.weight}, {r.label})
              </span>
            </li>
          ))
        )}
      </ul>
    </div>
  );

  return (
    <Phase2PageShell
      title="Learning roadmap"
      subtitle="Phase 4 — POST /api/roadmap. Same pipeline as Match; shows phased gaps to close."
    >
      <form onSubmit={onSubmit}>
        <label style={{ display: 'block', marginBottom: 4, fontSize: 13 }}>User profile</label>
        <textarea
          style={{ ...inputStyle, minHeight: 100 }}
          value={profile}
          onChange={(e) => setProfile(e.target.value)}
          placeholder="Skills, experience, projects…"
          required
        />
        <label style={{ display: 'block', marginBottom: 4, fontSize: 13 }}>Job title (optional)</label>
        <input style={inputStyle} value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} />
        <label style={{ display: 'block', marginBottom: 4, fontSize: 13 }}>Job description</label>
        <textarea
          style={{ ...inputStyle, minHeight: 120 }}
          value={jd}
          onChange={(e) => setJd(e.target.value)}
          required
        />
        <button type="submit" style={btnStyle} disabled={loading}>
          {loading ? 'Building…' : 'Build roadmap'}
        </button>
      </form>

      {error ? <p style={{ color: '#f87171', marginTop: 16 }}>{error}</p> : null}

      {data ? (
        <div style={{ marginTop: 24 }}>
          <p style={{ fontSize: 14 }}>
            <strong>Context fit score:</strong> {data.fit_score} / 100
          </p>
          <p style={{ fontSize: 14, marginTop: 8 }}>
            <strong>Top priorities</strong>: {(data.roadmap_top_skills || []).join(', ') || '—'}
          </p>
          <h3 style={{ fontSize: 16, marginTop: 20, color: '#f8fafc' }}>By learning phase</h3>
          {renderPhase('Foundation', data.roadmap_phases?.foundation)}
          {renderPhase('Intermediate', data.roadmap_phases?.intermediate)}
          {renderPhase('Advanced', data.roadmap_phases?.advanced)}
        </div>
      ) : null}
    </Phase2PageShell>
  );
}

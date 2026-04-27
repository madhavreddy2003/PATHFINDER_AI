import React, { useState } from 'react';
import { formatApiError, recommendJobs } from '../../api';
import Phase2PageShell from '../../components/phase2/Phase2PageShell';
import { RECOMMEND_DEMO_USERS } from './phase2DemoSamples';

const inputStyle = {
  width: '100%',
  boxSizing: 'border-box',
  padding: 10,
  borderRadius: 6,
  border: '1px solid #475569',
  background: '#0f172a',
  color: '#f1f5f9',
  marginBottom: 12,
  fontSize: 14,
  lineHeight: 1.45,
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

const selectStyle = {
  ...inputStyle,
  maxWidth: '100%',
  marginBottom: 16,
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  marginTop: 20,
  fontSize: 13,
};

const thtd = {
  border: '1px solid #334155',
  padding: '8px 10px',
  textAlign: 'left',
  verticalAlign: 'top',
};

const panel = {
  marginTop: 16,
  padding: 14,
  borderRadius: 8,
  border: '1px solid #334155',
  fontSize: 14,
  lineHeight: 1.5,
};

const errorPanel = {
  ...panel,
  borderColor: '#991b1b',
  background: 'rgba(127, 29, 29, 0.25)',
  color: '#fecaca',
};

const emptyPanel = {
  ...panel,
  color: '#94a3b8',
  background: '#0f172a',
};

const loadingPanel = {
  ...panel,
  background: '#1e293b',
  color: '#cbd5e1',
};

const hint = {
  fontSize: 13,
  color: '#64748b',
  marginBottom: 12,
  lineHeight: 1.5,
};

function profileToForm(up) {
  return {
    skillsText: (up.skills || []).join(', '),
    experience: String(up.experience ?? ''),
    projects: up.projects || '',
    certifications: up.certifications || '',
    education: up.education || '',
  };
}

function parseSkills(text) {
  return text
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Rank all jobs in backend/data/jobs.csv for a user profile.
 * Phase 12: sample user personas + loading / error / empty states.
 */
export default function RecommendJobsPage() {
  const first = RECOMMEND_DEMO_USERS[0];
  const initialForm = profileToForm(first.user_profile);

  const [sampleId, setSampleId] = useState(first.id);
  const [skillsText, setSkillsText] = useState(initialForm.skillsText);
  const [experience, setExperience] = useState(initialForm.experience);
  const [projects, setProjects] = useState(initialForm.projects);
  const [certifications, setCertifications] = useState(initialForm.certifications);
  const [education, setEducation] = useState(initialForm.education);
  const [jobs, setJobs] = useState([]);
  const [jobsFile, setJobsFile] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasRun, setHasRun] = useState(false);

  const applySampleUser = (id) => {
    const row = RECOMMEND_DEMO_USERS.find((u) => u.id === id);
    if (!row) return;
    const f = profileToForm(row.user_profile);
    setSampleId(id);
    setSkillsText(f.skillsText);
    setExperience(f.experience);
    setProjects(f.projects);
    setCertifications(f.certifications);
    setEducation(f.education);
    setJobs([]);
    setJobsFile('');
    setError('');
    setHasRun(false);
  };

  const onRecommend = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setJobs([]);
    setJobsFile('');
    const expNum = parseFloat(experience, 10);
    const payload = {
      user_profile: {
        skills: parseSkills(skillsText),
        experience: Number.isFinite(expNum) ? expNum : 0,
        projects,
        certifications,
        education,
      },
    };
    try {
      const data = await recommendJobs(payload);
      setJobs(data.jobs || []);
      setJobsFile(data.jobs_file || '');
      setHasRun(true);
    } catch (err) {
      setError(formatApiError(err));
      setHasRun(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Phase2PageShell
      title="Recommend jobs"
      subtitle="POST /api/recommend-jobs — scores every row in backend/data/jobs.csv and returns a ranked list."
    >
      <p style={hint}>
        <strong style={{ color: '#94a3b8' }}>Demo:</strong> Pick a sample user persona to fill the form, then click{' '}
        <strong>Rank jobs</strong>. The backend must have <code style={{ color: '#cbd5e1' }}>data/jobs.csv</code>{' '}
        available.
      </p>

      <label style={{ display: 'block', marginBottom: 6, fontSize: 13, fontWeight: 600 }}>Sample user</label>
      <select
        style={selectStyle}
        value={sampleId}
        onChange={(e) => applySampleUser(e.target.value)}
        aria-label="Sample user persona"
      >
        {RECOMMEND_DEMO_USERS.map((u) => (
          <option key={u.id} value={u.id}>
            {u.label}
          </option>
        ))}
      </select>

      <form onSubmit={onRecommend}>
        <label style={{ display: 'block', marginBottom: 4, fontSize: 13 }}>Skills (comma-separated)</label>
        <textarea
          style={{ ...inputStyle, minHeight: 80 }}
          value={skillsText}
          onChange={(e) => setSkillsText(e.target.value)}
          placeholder="python, sql, docker"
        />
        <label style={{ display: 'block', marginBottom: 4, fontSize: 13 }}>Experience (years)</label>
        <input
          type="number"
          min={0}
          step={0.5}
          style={inputStyle}
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
        />
        <label style={{ display: 'block', marginBottom: 4, fontSize: 13 }}>Projects</label>
        <textarea style={{ ...inputStyle, minHeight: 72 }} value={projects} onChange={(e) => setProjects(e.target.value)} />
        <label style={{ display: 'block', marginBottom: 4, fontSize: 13 }}>Certifications</label>
        <input style={inputStyle} value={certifications} onChange={(e) => setCertifications(e.target.value)} />
        <label style={{ display: 'block', marginBottom: 4, fontSize: 13 }}>Education</label>
        <input style={inputStyle} value={education} onChange={(e) => setEducation(e.target.value)} />

        <button type="submit" style={btnStyle} disabled={loading}>
          {loading ? 'Ranking…' : 'Rank jobs'}
        </button>
      </form>

      {loading ? (
        <div style={loadingPanel} role="status" aria-live="polite">
          <strong>Ranking jobs…</strong>
          <p style={{ margin: '8px 0 0', color: '#94a3b8' }}>
            Scoring your profile against each row in jobs.csv (first run may load ML models; can take a minute).
          </p>
        </div>
      ) : null}

      {error ? (
        <div style={errorPanel} role="alert">
          <strong>Error</strong>
          <p style={{ margin: '8px 0 0' }}>{error}</p>
        </div>
      ) : null}

      {!loading && !hasRun ? (
        <div style={emptyPanel}>
          <strong style={{ color: '#cbd5e1' }}>No rankings yet</strong>
          <p style={{ margin: '8px 0 0' }}>
            A sample profile is loaded above. Click <strong>Rank jobs</strong> to score every job in the CSV and see the
            ordered list.
          </p>
        </div>
      ) : null}

      {hasRun && !loading && !error && jobs.length === 0 ? (
        <div style={{ ...emptyPanel, marginTop: 8 }}>
          No jobs were returned. Ensure the backend has <strong>backend/data/jobs.csv</strong> and the API is reachable.
        </div>
      ) : null}

      {jobsFile && hasRun && !loading ? (
        <p style={{ fontSize: 12, color: '#64748b', marginTop: 12 }}>
          Data source: <code style={{ color: '#94a3b8' }}>{jobsFile}</code>
        </p>
      ) : null}

      {jobs.length > 0 ? (
        <table style={tableStyle}>
          <thead>
            <tr style={{ background: '#1e293b' }}>
              <th style={thtd}>#</th>
              <th style={thtd}>Job</th>
              <th style={thtd}>Fit</th>
              <th style={thtd}>Critical missing</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((j, idx) => (
              <tr key={j.job_id || idx}>
                <td style={thtd}>{idx + 1}</td>
                <td style={thtd}>
                  <div style={{ fontWeight: 600 }}>{j.title || '—'}</div>
                  <div style={{ fontSize: 12, color: '#94a3b8' }}>{j.job_id}</div>
                </td>
                <td style={thtd}>
                  <strong style={{ color: '#22d3ee' }}>{j.fit_score}</strong>
                  <div style={{ fontSize: 11, color: '#64748b', marginTop: 4 }}>
                    exp {j.experience_score} · bonus {j.bonus_score}
                  </div>
                </td>
                <td style={thtd}>{(j.critical_missing_skills || []).join(', ') || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
    </Phase2PageShell>
  );
}

import React, { useState } from 'react';
import { formatApiError, matchUserJob } from '../../api';
import Phase2PageShell from '../../components/phase2/Phase2PageShell';
import { MATCH_DEMO_SCENARIOS } from './phase2DemoSamples';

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

const boxStyle = {
  marginTop: 20,
  padding: 18,
  borderRadius: 8,
  background: '#1e293b',
  border: '1px solid #334155',
  fontSize: 14,
  lineHeight: 1.55,
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  marginTop: 12,
  fontSize: 13,
};

const thtd = {
  border: '1px solid #334155',
  padding: '6px 8px',
  textAlign: 'left',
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

function scenarioToForm(sc) {
  const up = sc.user_profile;
  const job = sc.job_description;
  return {
    skillsText: (up.skills || []).join(', '),
    experience: String(up.experience ?? ''),
    projects: up.projects || '',
    certifications: up.certifications || '',
    education: up.education || '',
    jobTitle: job.title || '',
    jd: job.jd_text || '',
    reqExp: job.required_experience == null || job.required_experience === '' ? '' : String(job.required_experience),
  };
}

function parseSkills(text) {
  return text
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Match structured user profile to a job (fit_scorer + roadmap priorities).
 * Phase 12: demo scenarios + loading / error / empty states.
 */
export default function MatchUserJobPage() {
  const first = MATCH_DEMO_SCENARIOS[0];
  const init = scenarioToForm(first);

  const [scenarioId, setScenarioId] = useState(first.id);
  const [skillsText, setSkillsText] = useState(init.skillsText);
  const [experience, setExperience] = useState(init.experience);
  const [projects, setProjects] = useState(init.projects);
  const [certifications, setCertifications] = useState(init.certifications);
  const [education, setEducation] = useState(init.education);
  const [jobTitle, setJobTitle] = useState(init.jobTitle);
  const [jd, setJd] = useState(init.jd);
  const [reqExp, setReqExp] = useState(init.reqExp);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasRun, setHasRun] = useState(false);

  const applyScenario = (id) => {
    const sc = MATCH_DEMO_SCENARIOS.find((s) => s.id === id);
    if (!sc) return;
    const f = scenarioToForm(sc);
    setScenarioId(id);
    setSkillsText(f.skillsText);
    setExperience(f.experience);
    setProjects(f.projects);
    setCertifications(f.certifications);
    setEducation(f.education);
    setJobTitle(f.jobTitle);
    setJd(f.jd);
    setReqExp(f.reqExp);
    setError('');
    setResult(null);
    setHasRun(false);
  };

  const onMatch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);
    const expNum = parseFloat(experience, 10);
    const payload = {
      user_profile: {
        skills: parseSkills(skillsText),
        experience: Number.isFinite(expNum) ? expNum : 0,
        projects,
        certifications,
        education,
      },
      job_description: {
        title: jobTitle,
        jd_text: jd,
        required_experience:
          reqExp.trim() === ''
            ? null
            : Number.isFinite(Number(reqExp)) && !Number.isNaN(Number(reqExp))
              ? Number(reqExp)
              : reqExp.trim(),
      },
    };
    try {
      const data = await matchUserJob(payload);
      setResult(data);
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
      title="Match user to job"
      subtitle="POST /api/match-user-job — fit score, gaps, roadmap priorities (weight_engine + fit_scorer)."
    >
      <p style={hint}>
        <strong style={{ color: '#94a3b8' }}>Demo:</strong> Choose a prefilled scenario (Data Analyst or Backend
        Developer), then click <strong>Match</strong>. You can edit any field before submitting.
      </p>

      <label style={{ display: 'block', marginBottom: 6, fontSize: 13, fontWeight: 600 }}>Load demo scenario</label>
      <select
        style={selectStyle}
        value={scenarioId}
        onChange={(e) => applyScenario(e.target.value)}
        aria-label="Demo scenario"
      >
        {MATCH_DEMO_SCENARIOS.map((s) => (
          <option key={s.id} value={s.id}>
            {s.label}
          </option>
        ))}
      </select>

      <form onSubmit={onMatch}>
        <h3 style={{ fontSize: 15, margin: '0 0 8px', color: '#94a3b8' }}>User profile</h3>
        <label style={{ display: 'block', marginBottom: 4, fontSize: 13 }}>Skills (comma-separated)</label>
        <textarea
          style={{ ...inputStyle, minHeight: 80 }}
          value={skillsText}
          onChange={(e) => setSkillsText(e.target.value)}
          placeholder="python, sql, tableau"
        />
        <label style={{ display: 'block', marginBottom: 4, fontSize: 13 }}>Experience (years)</label>
        <input
          type="number"
          min={0}
          step={0.5}
          style={inputStyle}
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          placeholder="e.g. 3"
        />
        <label style={{ display: 'block', marginBottom: 4, fontSize: 13 }}>Projects</label>
        <textarea
          style={{ ...inputStyle, minHeight: 72 }}
          value={projects}
          onChange={(e) => setProjects(e.target.value)}
          placeholder="Short summary (optional)"
        />
        <label style={{ display: 'block', marginBottom: 4, fontSize: 13 }}>Certifications</label>
        <input style={inputStyle} value={certifications} onChange={(e) => setCertifications(e.target.value)} />
        <label style={{ display: 'block', marginBottom: 4, fontSize: 13 }}>Education</label>
        <input style={inputStyle} value={education} onChange={(e) => setEducation(e.target.value)} />

        <h3 style={{ fontSize: 15, margin: '16px 0 8px', color: '#94a3b8' }}>Job</h3>
        <label style={{ display: 'block', marginBottom: 4, fontSize: 13 }}>Title</label>
        <input style={inputStyle} value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} />
        <label style={{ display: 'block', marginBottom: 4, fontSize: 13 }}>Job description</label>
        <textarea
          style={{ ...inputStyle, minHeight: 160 }}
          value={jd}
          onChange={(e) => setJd(e.target.value)}
          required
        />
        <label style={{ display: 'block', marginBottom: 4, fontSize: 13 }}>
          Required experience (years or text, optional)
        </label>
        <input
          style={inputStyle}
          value={reqExp}
          onChange={(e) => setReqExp(e.target.value)}
          placeholder="e.g. 3 or 3-5 years"
        />

        <button type="submit" style={btnStyle} disabled={loading}>
          {loading ? 'Matching…' : 'Match'}
        </button>
      </form>

      {loading ? (
        <div style={loadingPanel} role="status" aria-live="polite">
          <strong>Computing fit…</strong>
          <p style={{ margin: '8px 0 0', color: '#94a3b8' }}>
            Running skill extraction, weighting, and scoring against your profile.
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
          <strong style={{ color: '#cbd5e1' }}>No results yet</strong>
          <p style={{ margin: '8px 0 0' }}>
            A demo profile and job are loaded above. Click <strong>Match</strong> to see fit score, skill gaps, and
            roadmap priorities.
          </p>
        </div>
      ) : null}

      {result ? (
        <div style={boxStyle}>
          <p style={{ fontSize: 18, marginTop: 0 }}>
            <strong>Fit score:</strong>{' '}
            <span style={{ color: '#22d3ee' }}>{result.fit_score}</span> / 100
          </p>
          <p>
            <strong>Experience score:</strong> {result.experience_score}{' '}
            <span style={{ color: '#64748b' }}>·</span> <strong>Bonus score:</strong> {result.bonus_score}
          </p>
          <p>
            <strong>Matched skills:</strong> {(result.matched_skills || []).join(', ') || '—'}
          </p>
          <p>
            <strong>Missing skills:</strong> {(result.missing_skills || []).join(', ') || '—'}
          </p>
          <p>
            <strong>Critical missing:</strong> {(result.critical_missing_skills || []).join(', ') || '—'}
          </p>

          <p style={{ marginTop: 14, marginBottom: 6 }}>
            <strong>Roadmap priorities</strong>
          </p>
          {(result.roadmap_priority_skills || []).length === 0 ? (
            <p style={{ color: '#64748b' }}>—</p>
          ) : (
            <table style={tableStyle}>
              <thead>
                <tr style={{ background: '#0f172a' }}>
                  <th style={thtd}>Skill</th>
                  <th style={thtd}>Weight</th>
                  <th style={thtd}>Label</th>
                </tr>
              </thead>
              <tbody>
                {(result.roadmap_priority_skills || []).map((r) => (
                  <tr key={r.skill}>
                    <td style={thtd}>{r.skill}</td>
                    <td style={thtd}>{typeof r.weight === 'number' ? r.weight.toFixed(4) : r.weight}</td>
                    <td style={thtd}>{r.label}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <p style={{ marginTop: 14, marginBottom: 6 }}>
            <strong>Explanation</strong>
          </p>
          <ul style={{ margin: '8px 0 0 18px', padding: 0 }}>
            {(result.explanation || []).map((line, i) => (
              <li key={i} style={{ marginBottom: 6 }}>
                {line}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Phase2PageShell>
  );
}

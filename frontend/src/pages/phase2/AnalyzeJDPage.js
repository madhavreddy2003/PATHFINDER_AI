import React, { useState } from 'react';
import { analyzeJD, formatApiError } from '../../api';
import Phase2PageShell from '../../components/phase2/Phase2PageShell';
import { SAMPLE_DATA_ANALYST_JD } from './phase2DemoSamples';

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
  marginRight: 10,
};

const btnSecondary = {
  ...btnStyle,
  background: '#334155',
  color: '#e2e8f0',
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  marginTop: 20,
  fontSize: 14,
};

const thtd = {
  border: '1px solid #334155',
  padding: '8px 10px',
  textAlign: 'left',
};

const chipWrap = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 8,
  marginTop: 12,
};

const chip = {
  padding: '4px 10px',
  borderRadius: 999,
  background: '#1e293b',
  border: '1px solid #334155',
  fontSize: 13,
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

/**
 * Analyze JD: extract skills + hybrid weighted rows (Phase 9 backend).
 * Phase 12: prefilled Data Analyst sample + loading / error / empty states.
 */
export default function AnalyzeJDPage() {
  const [title, setTitle] = useState(SAMPLE_DATA_ANALYST_JD.title);
  const [jd, setJd] = useState(SAMPLE_DATA_ANALYST_JD.jd_text);
  const [extracted, setExtracted] = useState([]);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasResult, setHasResult] = useState(false);

  const loadSample = () => {
    setTitle(SAMPLE_DATA_ANALYST_JD.title);
    setJd(SAMPLE_DATA_ANALYST_JD.jd_text);
    setError('');
  };

  const onAnalyze = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await analyzeJD({ title, jd_text: jd });
      setExtracted(data.extracted_skills || []);
      setRows(data.weighted_skills || []);
      setHasResult(true);
    } catch (err) {
      setError(formatApiError(err));
      setExtracted([]);
      setRows([]);
      setHasResult(false);
    } finally {
      setLoading(false);
    }
  };

  const showEmptyTable =
    hasResult && !loading && !error && extracted.length === 0 && rows.length === 0;

  return (
    <Phase2PageShell
      title="Analyze job description"
      subtitle="POST /api/analyze-jd — extracted skills + weighted labels (skill_extractor + weight_engine)."
    >
      <p style={hint}>
        <strong style={{ color: '#94a3b8' }}>Demo:</strong> A sample Data Analyst posting is prefilled below.
        Adjust the text or click &quot;Reset sample&quot; to restore it.
      </p>

      <form onSubmit={onAnalyze}>
        <label style={{ display: 'block', marginBottom: 4, fontSize: 13, fontWeight: 600 }}>Job title</label>
        <input
          style={inputStyle}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Data Analyst"
        />
        <label style={{ display: 'block', marginBottom: 4, fontSize: 13, fontWeight: 600 }}>Job description</label>
        <textarea
          style={{ ...inputStyle, minHeight: 180 }}
          value={jd}
          onChange={(e) => setJd(e.target.value)}
          placeholder="Paste the full JD…"
          required
        />
        <div>
          <button type="submit" style={btnStyle} disabled={loading}>
            {loading ? 'Analyzing…' : 'Analyze'}
          </button>
          <button type="button" style={btnSecondary} onClick={loadSample} disabled={loading}>
            Reset sample
          </button>
        </div>
      </form>

      {loading ? (
        <div style={loadingPanel} role="status" aria-live="polite">
          <strong>Analyzing…</strong>
          <p style={{ margin: '8px 0 0', color: '#94a3b8' }}>
            Extracting skills and computing hybrid weights (may take a few seconds on first run).
          </p>
        </div>
      ) : null}

      {error ? (
        <div style={errorPanel} role="alert">
          <strong>Error</strong>
          <p style={{ margin: '8px 0 0' }}>{error}</p>
        </div>
      ) : null}

      {!loading && !error && !hasResult ? (
        <div style={emptyPanel}>
          <strong style={{ color: '#cbd5e1' }}>No results yet</strong>
          <p style={{ margin: '8px 0 0' }}>
            Click <strong>Analyze</strong> to extract canonical skills and the weighted skill table for the job
            description above.
          </p>
        </div>
      ) : null}

      {showEmptyTable ? (
        <div style={{ ...emptyPanel, marginTop: 16 }}>
          Analysis returned no skills. Try a longer JD with explicit technologies (e.g. Python, SQL, Tableau).
        </div>
      ) : null}

      {hasResult && extracted.length > 0 ? (
        <div style={{ marginTop: 20 }}>
          <strong style={{ fontSize: 15, color: '#f8fafc' }}>Extracted skills</strong>
          <div style={chipWrap}>
            {extracted.map((s, i) => (
              <span key={`${s}-${i}`} style={chip}>
                {s}
              </span>
            ))}
          </div>
        </div>
      ) : null}

      {hasResult && rows.length > 0 ? (
        <table style={tableStyle}>
          <caption
            style={{
              captionSide: 'top',
              textAlign: 'left',
              padding: '16px 0 8px',
              color: '#94a3b8',
              fontSize: 13,
            }}
          >
            Weighted skills (normalized weights ≈ sum to 1)
          </caption>
          <thead>
            <tr style={{ background: '#1e293b' }}>
              <th style={thtd}>Skill</th>
              <th style={thtd}>Weight</th>
              <th style={thtd}>Label</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={`${r.skill}-${i}`}>
                <td style={thtd}>{r.skill}</td>
                <td style={thtd}>{typeof r.weight === 'number' ? r.weight.toFixed(4) : r.weight}</td>
                <td style={thtd}>{r.label}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
    </Phase2PageShell>
  );
}

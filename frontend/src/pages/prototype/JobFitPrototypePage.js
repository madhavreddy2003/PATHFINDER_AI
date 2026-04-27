import React, { useState } from 'react';
import axios from 'axios';
import ProfileJobForm from '../../components/prototype/ProfileJobForm';
import MatchResultPanel from '../../components/prototype/MatchResultPanel';

/**
 * Week-1 full-stack prototype page: talks to FastAPI on port 8002 by default.
 *
 * Override with REACT_APP_PROTOTYPE_API in frontend/.env (e.g. http://127.0.0.1:8002).
 */
const PROTOTYPE_API_BASE = process.env.REACT_APP_PROTOTYPE_API || 'http://127.0.0.1:8002';

const JobFitPrototypePage = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async ({ profileText, jobTitle, jobDescription }) => {
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const { data } = await axios.post(`${PROTOTYPE_API_BASE}/api/match`, {
        profile_text: profileText,
        job_title: jobTitle,
        job_description: jobDescription,
      });
      setResult(data);
    } catch (e) {
      const msg =
        e.response?.data?.detail ||
        e.message ||
        'Is the prototype API running? (cd backend/prototype_week1 && uvicorn app:app --port 8002)';
      setError(String(msg));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-slate-100">Job fit prototype</h1>
        <p className="mt-2 text-slate-400">
          Phase 1 UI shell — backend returns placeholders until services are implemented. API:{' '}
          <code className="rounded bg-slate-800 px-1 text-cyan-300">{PROTOTYPE_API_BASE}</code>
        </p>
      </header>
      <div className="grid gap-8 md:grid-cols-2">
        <ProfileJobForm onSubmit={handleSubmit} loading={loading} />
        <MatchResultPanel result={result} error={error} />
      </div>
    </div>
  );
};

export default JobFitPrototypePage;

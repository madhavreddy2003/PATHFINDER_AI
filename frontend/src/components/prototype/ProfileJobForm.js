import React, { useState } from 'react';

/**
 * Phase 1: simple controlled form for profile/resume text + job title + JD.
 * Later: load defaults from CSV via API, file upload, etc.
 */
const ProfileJobForm = ({ onSubmit, loading }) => {
  const [profileText, setProfileText] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ profileText, jobTitle, jobDescription });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-slate-700 bg-slate-900/50 p-6">
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-300">Profile / resume (plain text)</label>
        <textarea
          className="min-h-[140px] w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-slate-100"
          value={profileText}
          onChange={(e) => setProfileText(e.target.value)}
          placeholder="Skills, experience, certifications…"
          required
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-300">Job title (optional)</label>
        <input
          type="text"
          className="w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-slate-100"
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
          placeholder="e.g. Senior Python Engineer"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-300">Job description</label>
        <textarea
          className="min-h-[160px] w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-slate-100"
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the full JD…"
          required
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-cyan-600 px-4 py-2 font-medium text-white hover:bg-cyan-500 disabled:opacity-50"
      >
        {loading ? 'Running…' : 'Run match (prototype)'}
      </button>
    </form>
  );
};

export default ProfileJobForm;

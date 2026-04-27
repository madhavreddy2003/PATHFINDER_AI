import React from 'react';

/**
 * Displays the week-1 API response. Phase 1 mostly shows the placeholder JSON;
 * later swap for structured cards (skills table, score gauge, roadmap list).
 */
const MatchResultPanel = ({ result, error }) => {
  if (error) {
    return (
      <div className="rounded-xl border border-red-800 bg-red-950/40 p-4 text-red-200">
        <p className="font-medium">Request failed</p>
        <pre className="mt-2 whitespace-pre-wrap text-sm">{error}</pre>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-slate-600 p-6 text-center text-slate-500">
        Submit the form to see extracted skills, weights, and fit score.
      </div>
    );
  }

  return (
    <div className="space-y-4 rounded-xl border border-slate-700 bg-slate-900/50 p-6">
      <h2 className="text-lg font-semibold text-slate-100">Match result</h2>
      <p className="text-sm text-slate-400">
        Job fit score: <span className="font-mono text-cyan-400">{result.job_fit_score}</span> / 100
      </p>
      <pre className="max-h-[480px] overflow-auto rounded-lg bg-slate-950 p-4 text-xs text-slate-300">
        {JSON.stringify(result, null, 2)}
      </pre>
    </div>
  );
};

export default MatchResultPanel;

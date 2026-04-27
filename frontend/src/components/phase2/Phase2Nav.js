import React from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Simple tab-style nav between the three Phase 2 prototype pages.
 */
const linkStyle = (active) => ({
  padding: '8px 14px',
  borderRadius: 6,
  textDecoration: 'none',
  color: active ? '#0f172a' : '#94a3b8',
  background: active ? '#22d3ee' : 'transparent',
  fontWeight: active ? 600 : 400,
  fontSize: 14,
});

const barStyle = {
  display: 'flex',
  gap: 8,
  flexWrap: 'wrap',
  marginBottom: 20,
  paddingBottom: 16,
  borderBottom: '1px solid #334155',
};

export default function Phase2Nav() {
  const { pathname } = useLocation();
  return (
    <nav style={barStyle} aria-label="Phase 2 prototype">
      <Link to="/phase2/analyze-jd" style={linkStyle(pathname === '/phase2/analyze-jd')}>
        Analyze JD
      </Link>
      <Link to="/phase2/match" style={linkStyle(pathname === '/phase2/match')}>
        Match User to Job
      </Link>
      <Link to="/phase2/recommend-jobs" style={linkStyle(pathname === '/phase2/recommend-jobs')}>
        Recommend Jobs
      </Link>
      <Link to="/phase2/roadmap" style={linkStyle(pathname === '/phase2/roadmap')}>
        Roadmap
      </Link>
    </nav>
  );
}

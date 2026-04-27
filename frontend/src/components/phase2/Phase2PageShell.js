import React from 'react';
import Phase2Nav from './Phase2Nav';

const shellStyle = {
  maxWidth: 900,
  margin: '0 auto',
  padding: '24px 16px 48px',
  color: '#e2e8f0',
  fontFamily: 'system-ui, sans-serif',
};

const titleStyle = {
  fontSize: 22,
  fontWeight: 700,
  marginBottom: 8,
  color: '#f8fafc',
};

const subStyle = {
  fontSize: 14,
  color: '#94a3b8',
  marginBottom: 20,
};

/**
 * Shared wrapper: title, subtitle, nav, then children.
 */
export default function Phase2PageShell({ title, subtitle, children }) {
  return (
    <div style={shellStyle}>
      <h1 style={titleStyle}>{title}</h1>
      {subtitle ? <p style={subStyle}>{subtitle}</p> : null}
      <Phase2Nav />
      {children}
    </div>
  );
}

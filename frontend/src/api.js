/**
 * PathFinder AI — Phase 11 prototype API client (FastAPI prototype backend).
 *
 * Default: http://127.0.0.1:8002
 * Override: REACT_APP_PHASE2_API or REACT_APP_API_URL
 *
 * Run backend (from ``backend/``):
 *   uvicorn pathfinder_app:app --host 127.0.0.1 --port 8002 --reload
 */

import axios from 'axios';

export const API_BASE =
  process.env.REACT_APP_PHASE2_API || process.env.REACT_APP_API_URL || 'http://127.0.0.1:8002';

/** @deprecated use API_BASE */
export const PHASE2_API_BASE = API_BASE;

const client = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 120000,
});

/**
 * Normalize FastAPI / axios errors for UI display.
 * @param {unknown} err
 * @returns {string}
 */
export function formatApiError(err) {
  const e = err && typeof err === 'object' ? err : {};
  const res = /** @type {{ response?: { data?: { detail?: unknown } } }} */ (e).response;
  const detail = res?.data?.detail;
  if (Array.isArray(detail)) {
    return detail
      .map((x) => (typeof x === 'string' ? x : x.msg || JSON.stringify(x)))
      .join('; ');
  }
  if (detail && typeof detail === 'object') {
    return JSON.stringify(detail);
  }
  if (typeof detail === 'string') {
    return detail;
  }
  if (e && /** @type {{ message?: string }} */ (e).message) {
    return /** @type {{ message?: string }} */ (e).message;
  }
  return 'Request failed';
}

/**
 * POST /api/analyze-jd
 * @param {{ title?: string, jd_text: string }} payload
 * @returns {Promise<{ extracted_skills: string[], weighted_skills: Array<{ skill: string, weight: number, label: string }> }>}
 */
export async function analyzeJD(payload) {
  const { data } = await client.post('/api/analyze-jd', payload);
  return data;
}

/**
 * POST /api/match-user-job
 * @param {{ user_profile: object, job_description: object }} payload
 */
export async function matchUserJob(payload) {
  const { data } = await client.post('/api/match-user-job', payload);
  return data;
}

/**
 * POST /api/recommend-jobs — ranks rows from backend/data/jobs.csv
 * @param {{ user_profile: object }} payload
 */
export async function recommendJobs(payload) {
  const { data } = await client.post('/api/recommend-jobs', payload);
  return data;
}

// --- Legacy / other Phase 2 endpoints ------------------------------------------------

/**
 * POST /api/match — taxonomy overlap (legacy pipeline).
 */
export async function matchUserToJob(profileText, jobTitle, jobDescription) {
  const { data } = await client.post('/api/match', {
    profile_text: profileText,
    job_title: jobTitle,
    job_description: jobDescription,
  });
  return data;
}

export async function fetchRoadmap(profileText, jobTitle, jobDescription) {
  const { data } = await client.post('/api/roadmap', {
    profile_text: profileText,
    job_title: jobTitle,
    job_description: jobDescription,
  });
  return data;
}

export async function fetchPhase2Users() {
  const { data } = await client.get('/api/phase2/users');
  return data;
}

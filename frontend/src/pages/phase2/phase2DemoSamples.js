/**
 * Phase 12 — Prefilled demo text for quick manual testing (Phase 2 UI).
 */

/** Sample Data Analyst job posting for Analyze JD + Match demos */
export const SAMPLE_DATA_ANALYST_JD = {
  title: 'Senior Data Analyst — Product Analytics',
  jd_text: `We are hiring a Senior Data Analyst to join our product team. You will own reporting pipelines, build dashboards in Tableau and Power BI, and partner with PMs on A/B testing and experimentation.

Required qualifications:
- Strong SQL (PostgreSQL, BigQuery) and Excel.
- Experience with dbt or Airflow for ETL is a plus.
- You should be comfortable with statistics, data visualization, and translating metrics into business recommendations.

Nice to have: Python, pandas, Snowflake, Looker, and experience in a high-growth SaaS environment.`,
};

/** Sample Backend Developer JD for Match demo */
export const SAMPLE_BACKEND_DEV_JD = {
  title: 'Backend Engineer — Python / APIs',
  jd_text: `Design and implement microservices in Python using FastAPI. You will work with PostgreSQL, Redis, and deploy to Kubernetes on AWS.

Required:
- Strong Python, REST API design, and SQL.
- Experience with Docker and CI/CD.
- Must have worked with authentication (OAuth/JWT) and message queues.

Preferred: GraphQL, Kafka, Terraform, and observability (OpenTelemetry).`,
};

/** Pre-built match scenarios: user profile + job */
export const MATCH_DEMO_SCENARIOS = [
  {
    id: 'analyst-to-da-role',
    label: 'Data analyst profile → Data Analyst JD',
    user_profile: {
      skills: ['sql', 'python', 'tableau', 'excel', 'statistics'],
      experience: 3,
      projects:
        'Built executive dashboards in Tableau; automated weekly KPI reports with SQL and Python. Partnered with PMs on funnel analysis.',
      certifications: 'Google Data Analytics Certificate',
      education: 'BS Statistics',
    },
    job_description: {
      title: SAMPLE_DATA_ANALYST_JD.title,
      jd_text: SAMPLE_DATA_ANALYST_JD.jd_text,
      required_experience: 4,
    },
  },
  {
    id: 'backend-to-backend-role',
    label: 'Backend developer profile → Backend Engineer JD',
    user_profile: {
      skills: ['python', 'postgresql', 'docker', 'rest api', 'git'],
      experience: 4,
      projects:
        'Microservices with FastAPI; PostgreSQL and Redis; deployed on AWS with Docker. Integrated OAuth2 for public APIs.',
      certifications: 'AWS Certified Developer – Associate',
      education: 'BS Computer Science',
    },
    job_description: {
      title: SAMPLE_BACKEND_DEV_JD.title,
      jd_text: SAMPLE_BACKEND_DEV_JD.jd_text,
      required_experience: 3,
    },
  },
];

/** Sample user personas for Recommend Jobs (same shape as API user_profile) */
export const RECOMMEND_DEMO_USERS = [
  {
    id: 'persona-data-analyst',
    label: 'Sample: Data analyst (SQL, Python, Tableau)',
    user_profile: {
      skills: ['sql', 'python', 'tableau', 'excel', 'statistics', 'data visualization'],
      experience: 3,
      projects: 'Dashboards in Tableau; SQL pipelines for marketing attribution; A/B test analysis with PMs.',
      certifications: 'Tableau Desktop Specialist',
      education: 'BS Mathematics',
    },
  },
  {
    id: 'persona-backend',
    label: 'Sample: Backend engineer (Python, Docker, AWS)',
    user_profile: {
      skills: ['python', 'fastapi', 'postgresql', 'docker', 'kubernetes', 'aws'],
      experience: 5,
      projects: 'REST APIs with FastAPI; CI/CD with GitHub Actions; observability with structured logging.',
      certifications: 'AWS Certified Developer',
      education: 'BS Computer Science',
    },
  },
  {
    id: 'persona-ml',
    label: 'Sample: ML engineer (Python, sklearn, pandas)',
    user_profile: {
      skills: ['python', 'pandas', 'numpy', 'scikit-learn', 'statistics', 'jupyter'],
      experience: 2,
      projects: 'Training and evaluating classification models; feature stores; collaboration with ML platform team.',
      certifications: '',
      education: 'MS Data Science',
    },
  },
];

# RuralConnect – Rural Youth Employment Platform

React frontend + Node/Express/MongoDB backend that connects rural youth with jobs.

## Features

- Youth registration and login (JWT)
- **Jobs are visible only after login** – the home page shows a "login to view jobs" panel to visitors, and every `/jobs` page is protected (frontend `ProtectedRoute` + backend `protect` middleware)
- Job categories: Full-time, Part-time, Contract, Internship, Remote, Local
- **Job notifications** – a 🔔 bell shows new jobs posted since your last visit, plus Accepted / Rejected updates on your applications
- Apply for a job, track **My Applications**, and **Save** jobs for later
- Dashboard with application / saved / notification counts and the latest jobs

## Run the project

### Backend (`/backend`)

```bash
cd backend
npm install
# .env needs: PORT=5000, MONGODB_URI=..., JWT_SECRET=...
node seedJobs.js     # adds 13 sample jobs (all categories) – safe to re-run
npm run dev          # http://localhost:5000
```

### Frontend (`/fontend/frontend`)

```bash
cd fontend/frontend
npm install
npm start            # http://localhost:3000
```

## Adding new jobs (they appear in every user's notifications automatically)

Employers / admins can post a job through the API. Log in as an employer to get a token, then:

```bash
curl -X POST http://localhost:5000/api/jobs \
  -H "Authorization: Bearer <EMPLOYER_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Data Entry Operator",
    "company": "ABC Services",
    "description": "Enter records on computer.",
    "location": "Araku, Andhra Pradesh",
    "salaryMin": 8000,
    "salaryMax": 12000,
    "jobType": "Part-time",
    "skills": "Typing, MS Excel",
    "vacancies": 3
  }'
```

`jobType` must be one of: `Full-time`, `Part-time`, `Contract`, `Internship`, `Remote`, `Local`.
You can also add jobs to `seedJobs.js` and run it again, or insert them in MongoDB Compass –
any job created in the last 30 days is shown as a notification.

## API overview

| Method | Endpoint | Access |
| --- | --- | --- |
| POST | `/api/auth/register`, `/api/auth/login` | Public |
| GET | `/api/jobs`, `/api/jobs/:id` | Logged-in users |
| POST | `/api/jobs` | Employer / admin |
| GET / PUT | `/api/youth/profile` | Youth |
| GET | `/api/youth/saved` | Logged-in users |
| PUT | `/api/youth/saved/:jobId` | Logged-in users (toggle save) |
| POST | `/api/applications/:jobId/apply` | Youth |
| GET | `/api/applications/my-applications` | Youth |
| GET | `/api/notifications` | Logged-in users |
| PUT | `/api/notifications/read` | Logged-in users |

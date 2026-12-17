# SchoolIEP

> **Browser preview:** [SchoolIEP interactive demo](https://alishah1029384756.github.io/AliShah1029384756/demos/schooliep/) — standalone interactive sample-data demo; not connected to the original backend.


### Individualized Education Plan Management Platform

SchoolIEP is a full-stack web application designed to organize **student records, individualized education plans (IEPs), goals, parent coordination, and progress reporting** in a structured school workflow.

> **Portfolio / academic project:** SchoolIEP demonstrates full-stack software engineering and education-domain workflow design. It is not a certified educational, medical, or institutional records system.

**Project maintainer:** [Syed Muhammad Ali Naqvi](https://github.com/AliShah1029384756), **FAST-NUCES BSCS graduate (2022–2026)**. SchoolIEP is part of my EdTech software portfolio. See the [SchoolIEP case study](https://alishah1029384756.github.io/AliShah1029384756/projects/schooliep.html) and [professional portfolio](https://alishah1029384756.github.io/AliShah1029384756/).

## Quick Links

- **Source Code:** https://github.com/AliShah1029384756/SchoolIEP
- **Interactive Demo:** https://alishah1029384756.github.io/AliShah1029384756/demos/schooliep/ — standalone fictional sample-data preview; original backend is not connected.
- **Case Study:** https://alishah1029384756.github.io/AliShah1029384756/projects/schooliep.html

## Key Features

- IEP lifecycle management from draft to active tracking
- Student profile and record management
- Parent coordination and profile management
- Individual learning goal creation and progress tracking
- Period-based progress reporting
- JWT authentication and protected workflows
- Domain-specific REST API modules
- React-based dashboard and management interface

## Technology Stack

### Frontend

- React · Vite · JavaScript

### Backend

- Node.js · Express.js · MongoDB · Mongoose · JWT authentication

## Architecture

```text
React + Vite Frontend
        │
        │ REST API
        ▼
Node.js + Express Backend
        │
        ├── Authentication
        ├── Student Management
        ├── Parent Management
        ├── IEP Management
        ├── Goal & Progress Tracking
        └── Progress Reports
        │
        ▼
MongoDB + Mongoose
```

## Project Structure

```text
SchoolIEP/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── .env.example
├── frontend/
├── SCHOOLIEP_PHASE1_REPORT.md
├── SETUP_GUIDE.md
└── README.md
```

## Local Setup

### Prerequisites

- Node.js 18+
- npm
- MongoDB (local or Atlas)

### 1. Clone the repository

```bash
git clone https://github.com/AliShah1029384756/SchoolIEP.git
cd SchoolIEP
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and configure the values for your local environment.

### 3. Start the backend

```bash
npm start
```

Backend: `http://localhost:5001`

### 4. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:5173`

## Security

Environment files are excluded from version control through `.gitignore`, and a safe `.env.example` template is provided.

For deployment, use strong secrets, restrict CORS origins, protect MongoDB network access, and avoid logging credentials or authentication tokens.

## Documentation

Additional project documentation is available in the repository:

- [`SCHOOLIEP_PHASE1_REPORT.md`](SCHOOLIEP_PHASE1_REPORT.md) — implementation report
- [`SETUP_GUIDE.md`](SETUP_GUIDE.md) — setup and integration notes

## Learning Outcomes

SchoolIEP demonstrates practical experience with:

- Domain-specific CRUD API design
- MongoDB/Mongoose relationships and references
- JWT-protected educational workflows
- React dashboard organization
- Full-stack frontend/backend integration
- Progress tracking and reporting workflows

## Scope Note

SchoolIEP is an academic/software engineering project. It should not be represented as a certified institutional IEP records platform or as evidence of compliance with any specific educational or privacy regulation.

## Project Status

**Portfolio / academic project — source code and a standalone interactive sample-data demo are available.**

## Portfolio Directory

- **Projects and case studies:** https://alishah1029384756.github.io/AliShah1029384756/projects.html
- **Interactive demos gallery:** https://alishah1029384756.github.io/AliShah1029384756/demos/

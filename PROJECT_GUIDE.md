# SchoolIEP Project Guide

**Project structure, architecture, development conventions, and maintenance notes**

---

## Project Overview

SchoolIEP is an Individualized Education Plan management system for schools. It provides student enrollment, IEP management, goal tracking, progress reporting, and parent coordination workflows.

> **Portfolio / academic project:** This guide documents the current implementation. It should not be treated as evidence of production institutional compliance or certification.

---

## Folder Structure

```text
SchoolIEP/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── vite.config.js
│   ├── package.json
│   └── .env.example
│
├── backend/
│   ├── models/
│   │   ├── IEP.js
│   │   ├── Goal.js
│   │   ├── Student.js
│   │   ├── Parent.js
│   │   └── ProgressReport.js
│   ├── routes/
│   │   ├── iepRoutes.js
│   │   ├── studentRoutes.js
│   │   ├── goalRoutes.js
│   │   ├── parentRoutes.js
│   │   └── progressRoutes.js
│   ├── middleware/
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── MODULE_REUSE_MAP.md
├── SCHOOLIEP_PHASE1_REPORT.md
├── SETUP_GUIDE.md
├── PROJECT_GUIDE.md
└── README.md
```

---

## Technology Stack

### Frontend
- **Framework:** React 18
- **Routing:** React Router v6
- **State:** Context API
- **Styling:** CSS3
- **Build Tool:** Vite

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Authentication:** JWT

### Important security note

JWT authentication is implemented, but this project should not be described as having fully production-grade RBAC or institutional data-security compliance unless those controls are explicitly verified in the current implementation.

---

## Component Architecture

```text
React Application
  ├── Authentication / routing
  ├── IEP dashboard
  ├── Student management
  ├── IEP and goal management
  └── Progress reporting

Express API
  ├── Authentication
  ├── IEP routes
  ├── Student routes
  ├── Goal routes
  ├── Parent routes
  └── Progress routes

MongoDB / Mongoose
  ├── IEP
  ├── Goal
  ├── Student
  ├── Parent
  └── ProgressReport
```

---

## API Modules

The backend is organized around five domain route groups:

- **IEP** — IEP lifecycle and student-specific IEP workflows
- **Students** — enrollment and student records
- **Goals** — learning goals and progress values
- **Parents** — parent records and student relationships
- **Progress** — progress reports and summaries

Authentication middleware protects authenticated API requests.

> When adding or changing authorization rules, verify both authentication and resource ownership/role permissions. Do not assume that a valid JWT alone provides fine-grained authorization.

---

## Development Conventions

### File naming
- React components: PascalCase
- CSS files: match their component/page where practical
- Routes: camelCase
- Models: PascalCase

### Code organization
- Keep components focused.
- Keep API routes separated by domain.
- Put reusable state in Context when appropriate.
- Keep environment-specific configuration out of source code.

### Coding standards
- Prefer `const`/`let` over `var`.
- Handle API errors explicitly.
- Validate user input at API boundaries.
- Keep secrets in environment variables.
- Avoid logging credentials, tokens, or sensitive records.

---

## API Integration Pattern

Authenticated frontend requests should send the JWT as a Bearer token:

```javascript
const response = await fetch('/api/students', {
  headers: {
    Authorization: `Bearer ${token}`
  }
});
```

Frontend code should handle at least:

- loading state
- success state
- empty state
- API failure state
- authentication failure

---

## Testing Checklist

Before a meaningful release, manually verify:

- [ ] Authentication succeeds with valid credentials
- [ ] Invalid/expired tokens are rejected
- [ ] Student CRUD works
- [ ] IEP CRUD works
- [ ] Goal creation and progress updates work
- [ ] Parent/student relationships work
- [ ] Progress reports work
- [ ] Forms validate input
- [ ] API errors are surfaced clearly
- [ ] Responsive layouts work on mobile
- [ ] No secrets are committed
- [ ] CORS configuration matches the intended frontend origin
- [ ] Resource ownership and role permissions are verified where applicable

---

## Security Practices

- Keep `.env` files out of version control.
- Use `.env.example` templates without real secrets.
- Set a strong `JWT_SECRET` in the deployment environment.
- Restrict CORS with `CORS_ORIGIN` rather than using a wildcard in production.
- Protect MongoDB network access and credentials.
- Do not log passwords, JWTs, or sensitive student information.
- Treat this project as an academic/portfolio system unless production security and compliance have been independently validated.

---

## AutiSmart Relationship

SchoolIEP is a related application in the same autism/education problem space as the **AutiSmart FYP**. The repository's `MODULE_REUSE_MAP.md` documents selected concepts and patterns adapted from AutiSmart, while SchoolIEP adds school-specific functionality such as IEP lifecycle management, goals, parent coordination, and academic reporting.

Do not describe the project as a completely independent system or claim a specific percentage of reused code/material without evidence.

---

## Future Ideas

Potential future enhancements may include:

- PDF export for IEP reports
- email notifications
- richer parent-facing workflows
- advanced analytics
- document management
- additional reporting
- stronger automated authorization/ownership tests

These are future ideas, not necessarily current features.

---

**Documentation status:** Maintained alongside the current repository implementation.

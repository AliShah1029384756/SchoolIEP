# SchoolIEP

## Description
SchoolIEP is an Individualized Education Plan (IEP) management platform for schools to organize student records, goals, parent coordination, and progress reporting.

## Technologies Used
- Languages: JavaScript
- Frameworks/Tools: React (Vite), Node.js, Express.js, Mongoose
- Database: MongoDB
- Authentication: JWT token middleware

## Project Structure
- `backend/` API server, models, auth middleware, route handlers
- `frontend/` React dashboards and management modules
- `SCHOOLIEP_PHASE1_REPORT.md` implementation report
- `SETUP_GUIDE.md` setup and integration instructions

## How to Run
1. Backend setup
	- `cd backend`
	- `npm install`
	- Copy `.env.example` to `.env` and configure values
	- `npm start`
2. Frontend setup
	- `cd frontend`
	- `npm install`
	- `npm run dev`

Default ports:
- Backend: 5001
- Frontend: 5173

## Key Features
- IEP lifecycle management (draft to active tracking)
- Student and parent profile management
- Goal creation with progress percentage updates
- Progress report generation by period
- Structured API modules for school workflows

## Learning Outcomes
- Building domain-specific CRUD APIs at scale
- Managing related entities with Mongoose references
- Role-protected educational workflows in Express
- React multi-page dashboard organization

## Demo/Results
- Local demo is ready after environment setup.
- Detailed outcomes are available in `SCHOOLIEP_PHASE1_REPORT.md` and `SETUP_GUIDE.md`.

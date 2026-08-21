# SchoolIEP — Setup & Integration Guide

Complete local setup and integration notes for the SchoolIEP academic project.

> **Security:** This guide intentionally uses placeholders only. Never commit real passwords, API keys, JWT secrets, SMTP credentials, or database credentials.

## Prerequisites

- Node.js 18+ (20+ recommended)
- npm 9+
- MongoDB local or Atlas
- Git
- VS Code or another code editor

## 1. Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
MONGODB_URI=mongodb://localhost:27017/schooliep
JWT_SECRET=<generate-a-long-random-secret>
PORT=5001
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=<your-email>
SMTP_PASS=<your-app-password>
SENDGRID_API_KEY=<optional-api-key>
```

Start the backend:

```bash
npm start
```

Expected local address: `http://localhost:5001`

## 2. Frontend Setup

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5001/api
VITE_ENV=development
```

Start the frontend:

```bash
npm run dev
```

Expected local address: `http://localhost:5173`

## 3. Authentication & API Testing

Use your own locally created test account. Do **not** publish real or reusable credentials in documentation.

Example request pattern:

```bash
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"<test-account-email>","password":"<test-account-password>"}'
```

Use the returned JWT only in your local environment:

```text
Authorization: Bearer <YOUR_TOKEN>
```

For Postman, create local environment variables such as:

```json
{
  "baseUrl": "http://localhost:5001/api",
  "token": "",
  "studentId": "",
  "iepId": "",
  "goalId": ""
}
```

## 4. Core Integration Models

SchoolIEP expects application data around users, schools, students, IEPs, goals, and progress records. The exact schema should be verified against the current source code rather than copied from this document as a contract.

## 5. Deployment

For production deployment, configure environment variables through the hosting provider's secret/environment-variable system. Do not place production credentials in Git.

Recommended production practices:

- Use HTTPS.
- Use a strong randomly generated JWT secret.
- Restrict MongoDB network access.
- Configure CORS for trusted origins only.
- Enable rate limiting and input validation.
- Keep dependencies updated.
- Monitor application errors and logs without exposing sensitive data.
- Rotate credentials immediately if exposure is suspected.

The project can be deployed to a Node-compatible backend host and a static frontend host such as Vercel; exact provider configuration should follow the current provider documentation.

## 6. Security Checklist

- [ ] `.env` files are ignored by Git.
- [ ] No real credentials are committed.
- [ ] JWT secrets are unique and randomly generated.
- [ ] Passwords are hashed by the application.
- [ ] CORS is restricted in production.
- [ ] Input validation is enabled.
- [ ] Authentication endpoints are protected against abuse.
- [ ] MongoDB access is restricted.
- [ ] HTTPS is enabled in production.
- [ ] Sensitive information is excluded from logs.

## 7. Troubleshooting

### MongoDB connection failure

Check that MongoDB is running and that `MONGODB_URI` is correct. For Atlas, verify credentials and network access settings.

### Port already in use

Change `PORT` in the backend `.env` or stop the process currently using the port.

### JWT authentication failure

Confirm that the backend is using the expected local `JWT_SECRET`, that the token is current, and that requests use the `Authorization: Bearer <TOKEN>` format.

### CORS failure

Confirm that `CORS_ORIGIN` exactly matches the frontend origin and restart the backend after changing environment variables.

## 8. Notes

This guide is intended for local reproduction and development. Keep implementation-specific details synchronized with the current source code.

**Project:** SchoolIEP  
**Repository:** `AliShah1029384756/SchoolIEP`

# SchoolIEP Setup & Integration Guide

**Complete setup instructions for SchoolIEP integration and deployment**

---

## Prerequisites

Before starting, ensure you have:
- Node.js 16+ installed
- npm 8+ installed
- MongoDB (local or Atlas account)
- Git installed
- A code editor (VS Code recommended)

---

## Backend Setup

### 1. Navigate to Backend Directory
```bash
cd AutiSmart-SchoolIEP/backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Create Environment File
Create `.env` file in the backend directory:

```env
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/schooliep

# Or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/schooliep

# Authentication
JWT_SECRET=your_very_secret_key_min_32_characters_long_for_security

# Server Configuration
PORT=5001
NODE_ENV=development

# Frontend Configuration
CORS_ORIGIN=http://localhost:5173

# Optional: Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_password

# Optional: API Keys
SENDGRID_API_KEY=your_sendgrid_key
```

### 4. Start MongoDB (Local)
```bash
# On Windows
mongod

# On macOS
brew services start mongodb-community

# On Linux
sudo systemctl start mongod
```

### 5. Verify MongoDB Connection
```bash
# Test connection
mongo mongodb://localhost:27017
```

### 6. Start Backend Server
```bash
npm start
```

**Expected Output:**
```
Server running on PORT 5001
MongoDB connected successfully
```

---

## Frontend Setup

### 1. Navigate to Frontend Directory
```bash
cd ../frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Create Environment File
Create `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5001/api
VITE_ENV=development
```

### 4. Start Development Server
```bash
npm run dev
```

**Expected Output:**
```
➜  Local:   http://localhost:5173/
```

### 5. Access the Application
Open browser and navigate to: `http://localhost:5173`

---

## Testing the Application

### 1. Login to Application
```
Email: staff@school.edu
Password: demo@123
```

### 2. Test Student Enrollment
1. Navigate to Student Management
2. Click "Add Student"
3. Fill in student details:
   - First Name: John
   - Last Name: Doe
   - Grade: 3
   - Student ID: STU001
4. Submit form

### 3. Test IEP Creation
1. Navigate to IEP Dashboard
2. Click "Create IEP"
3. Select enrolled student
4. Set IEP period (dates)
5. Submit

### 4. Test Goal Management
1. Open created IEP
2. Click "Add Goal"
3. Fill in:
   - Description: "Improve reading comprehension"
   - Category: Academic
   - Target Date: May 31, 2026
4. Submit

### 5. Test Progress Reporting
1. Click "Create Report"
2. Select report period (Quarter)
3. Add observations for each goal
4. Download/Export report

---

## Integration with Existing Systems

### Integration with User Management
The SchoolIEP system expects a User model with:
```javascript
{
  _id: ObjectId
  email: String
  password: String (hashed)
  role: String (enum: admin/principal/director/teacher/parent/student)
  schoolId: Ref → School
  profile: Object
  createdAt: Date
  updatedAt: Date
}
```

### Integration with School Management
Expected School model:
```javascript
{
  _id: ObjectId
  name: String
  address: String
  phone: String
  email: String
  districtId: Ref → District
  staff: [Ref → User]
  students: [Ref → Student]
  createdAt: Date
  updatedAt: Date
}
```

---

## API Testing

### Using curl

#### 1. Login to Get Token
```bash
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "staff@school.edu",
    "password": "demo@123"
  }'
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "123456",
    "email": "staff@school.edu",
    "role": "teacher"
  }
}
```

#### 2. Create Student
```bash
curl -X POST http://localhost:5001/api/students \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "grade": "3",
    "studentId": "STU001",
    "dateOfBirth": "2015-03-15",
    "schoolId": "SCHOOL001",
    "disabilities": ["Autism Spectrum Disorder"],
    "specialNeeds": "Sensory sensitivities"
  }'
```

#### 3. Get All Students
```bash
curl -X GET http://localhost:5001/api/students \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### 4. Create IEP
```bash
curl -X POST http://localhost:5001/api/ieps \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "studentId": "STUDENT_ID",
    "title": "IEP 2026",
    "grade": "3",
    "status": "draft",
    "startDate": "2026-03-30",
    "endDate": "2026-05-30"
  }'
```

#### 5. Create Goal
```bash
curl -X POST http://localhost:5001/api/goals \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "iepId": "IEP_ID",
    "description": "Improve reading comprehension by 20%",
    "category": "academic",
    "status": "not-started",
    "targetDate": "2026-05-30"
  }'
```

#### 6. Update Goal Progress
```bash
curl -X PATCH http://localhost:5001/api/goals/GOAL_ID/progress \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "progressPercentage": 50,
    "status": "on-track"
  }'
```

#### 7. Create Progress Report
```bash
curl -X POST http://localhost:5001/api/progress \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "iepId": "IEP_ID",
    "period": "quarter",
    "notes": "Good progress this quarter"
  }'
```

---

## Using Postman

### 1. Import Collection
1. Open Postman
2. Create new Collection "SchoolIEP"
3. Create folder "Auth"

### 2. Set Environment Variables
Create environment with:
```json
{
  "baseUrl": "http://localhost:5001/api",
  "token": "",
  "studentId": "",
  "iepId": "",
  "goalId": ""
}
```

### 3. Create Requests

**POST → Login**
- URL: `{{baseUrl}}/auth/login`
- Body: `{"email":"staff@school.edu","password":"demo@123"}`
- Script: Set token from response

**POST → Create Student**
- URL: `{{baseUrl}}/students`
- Headers: `Authorization: Bearer {{token}}`
- Body: Student data

**GET → List Students**
- URL: `{{baseUrl}}/students`
- Headers: `Authorization: Bearer {{token}}`

**POST → Create IEP**
- URL: `{{baseUrl}}/ieps`
- Headers: `Authorization: Bearer {{token}}`
- Body: IEP data

---

## Deployment to Production

### MongoDB Atlas Setup
1. Create account at mongodb.com/cloud/atlas
2. Create cluster
3. Add IP to whitelist
4. Create database user
5. Copy connection string
6. Update MONGODB_URI in .env

### Backend Deployment (Heroku)

```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create app
heroku create schooliep-api

# Add MongoDB Atlas URI
heroku config:set MONGODB_URI=mongodb+srv://...
heroku config:set JWT_SECRET=your_production_secret
heroku config:set CORS_ORIGIN=https://your-frontend-domain.com

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### Frontend Deployment (Vercel)

```bash
# Build production bundle
npm run build

# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Update VITE_API_URL to production backend
```

---

## Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| MONGODB_URI | Database connection string | mongodb://localhost:27017/schooliep |
| JWT_SECRET | Secret for JWT signing | min_32_characters |
| PORT | Server port | 5001 |
| NODE_ENV | Environment | development/production |
| CORS_ORIGIN | Frontend URL for CORS | http://localhost:5173 |
| VITE_API_URL | Backend API URL | http://localhost:5001/api |

---

## Troubleshooting

### MongoDB Connection Failed
**Error**: `MongooseError: Cannot connect to MongoDB`

**Solutions:**
1. Check MongoDB is running: `mongod`
2. Verify connection string in .env
3. Check MongoDB credentials
4. Verify network access (for Atlas)

### Port 5001 Already in Use
**Error**: `Error: listen EADDRINUSE: address already in use :::5001`

**Solutions:**
```bash
# Find process on port 5001
lsof -i :5001

# Kill process
kill -9 <PID>

# Or change port in .env
PORT=5002
```

### JWT Token Invalid
**Error**: `Invalid token` or `Unauthorized`

**Solutions:**
1. Check Authorization header format: `Bearer token`
2. Verify JWT_SECRET matches backend
3. Check token hasn't expired
4. Get new token by logging in

### CORS Error
**Error**: `Access to XMLHttpRequest blocked by CORS policy`

**Solutions:**
1. Check CORS_ORIGIN in backend .env
2. Must match frontend URL exactly
3. Ensure backend server is running
4. Check browser console for details

### Module Not Found
**Error**: `Cannot find module 'xyz'`

**Solutions:**
1. Run `npm install` in backend directory
2. Check package.json for dependencies
3. Verify file paths in imports
4. Restart server after npm install

---

## Performance Optimization

### Database Optimization
1. Create indexes on frequently queried fields
2. Use pagination for large datasets
3. Monitor query performance
4. Archive old data regularly

### Backend Optimization
1. Enable gzip compression
2. Implement caching
3. Use connection pooling
4. Monitor memory usage

### Frontend Optimization
1. Lazy load components
2. Optimize images
3. Minify CSS/JS
4. Use CDN for assets

---

## Monitoring & Logging

### Backend Logging
Enable logging in server:
```javascript
console.log('Event:', new Date());
console.error('Error:', error);
```

### Production Monitoring
Consider using:
- Sentry for error tracking
- Loggly for log aggregation
- New Relic for performance monitoring
- Datadog for infrastructure monitoring

---

## Security Checklist

- [ ] JWT_SECRET is long and random (32+ characters)
- [ ] CORS_ORIGIN matches production domain
- [ ] MongoDB credentials are secured
- [ ] Environment variables not committed to git
- [ ] HTTPS enabled in production
- [ ] Password hashing implemented
- [ ] Input validation on all endpoints
- [ ] Rate limiting enabled
- [ ] CSRF tokens implemented
- [ ] Regular security updates

---

## Next Steps

1. ✅ Setup local development environment
2. ✅ Test all API endpoints
3. ✅ Configure production environment
4. ✅ Deploy backend to cloud
5. ✅ Deploy frontend to CDN
6. ✅ Test in production
7. ✅ Monitor and optimize
8. ✅ Plan Phase 2 enhancements

---

**Last Updated**: March 2026
**Version**: 1.0.0

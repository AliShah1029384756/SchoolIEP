# SchoolIEP API Documentation

Base URL: `/api`

## IEP Routes
- `GET /ieps`
- `GET /ieps?schoolId=&status=`
- `GET /ieps/school/:schoolId`
- `GET /ieps/student/:studentName`
- `POST /ieps`
- `GET /ieps/:id`
- `PUT /ieps/:id`
- `PATCH /ieps/:id/status`
- `DELETE /ieps/:id`

## Student Routes
- `GET /students`
- `GET /students?schoolId=`
- `GET /students/school/:schoolId`
- `POST /students`
- `GET /students/:id`
- `PUT /students/:id`
- `DELETE /students/:id`

## Goal Routes
- `GET /goals`
- `GET /goals?iepId=`
- `POST /goals`
- `GET /goals/:id`
- `PUT /goals/:id`
- `PATCH /goals/:id/progress`
- `DELETE /goals/:id`

## Parent Routes
- `GET /parents`
- `POST /parents`
- `GET /parents/student/:studentId`
- `GET /parents/:id`
- `PUT /parents/:id`
- `DELETE /parents/:id`

## Progress Routes
- `GET /progress/:iepId`
- `GET /progress/reports/:iepId`
- `POST /progress`
- `PUT /progress/:id`
- `PUT /progress/goal/:goalId`
- `GET /progress/summary/:iepId`

## Authentication
Use Bearer token in Authorization header:
`Authorization: Bearer <jwt_token>`

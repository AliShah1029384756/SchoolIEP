# SchoolIEP Project Guide

**Project structure, guidelines, and best practices**

---

## Project Overview

SchoolIEP is an Individualized Education Plan management system for schools. It provides IEP creation, student enrollment, goal tracking, progress reporting, and parent communication.

---

## Project Statistics

| Metric | Value |
|--------|-------|
| Frontend Components | 4 |
| Backend Routes | 5 |
| API Endpoints | 31 |
| MongoDB Models | 5 |
| CSS Files | 4 |
| Frontend LOC | 1,250+ |
| Backend LOC | 800+ |
| CSS LOC | 1,650+ |

---

## Folder Structure

```
AutiSmart-SchoolIEP/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── IEPDashboard.jsx (320 LOC)
│   │   │   ├── StudentManagement.jsx (350 LOC)
│   │   │   ├── IEPGoals.jsx (280 LOC)
│   │   │   ├── ProgressReport.jsx (300 LOC)
│   │   │   └── [layout components]
│   │   ├── pages/
│   │   ├── context/
│   │   ├── styles/
│   │   │   ├── IEPDashboard.css
│   │   │   ├── StudentManagement.css
│   │   │   ├── IEPGoals.css
│   │   │   └── ProgressReport.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── vite.config.js
│   ├── package.json
│   └── .env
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
│   └── .env
│
└── Documentation/
    ├── README.md
    ├── SCHOOLIEP_PHASE1_REPORT.md
    ├── SETUP_GUIDE.md
    ├── PROJECT_GUIDE.md (this file)
    └── ROADMAP.md
```

---

## Technology Stack

### Frontend
- **Framework**: React 18.2+
- **Routing**: React Router v6
- **State**: Context API
- **Styling**: CSS3 with variables
- **Build Tool**: Vite

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose
- **Auth**: JWT + RBAC

### Database
- **Type**: NoSQL (MongoDB)
- **Schemas**: 5 models (IEP, Goal, Student, Parent, ProgressReport)
- **Indexes**: Performance-optimized

---

## Component Architecture

### Frontend Layer
```
App.jsx (Router)
  ├── LoginPage
  ├── IEPDashboard
  │   ├── Active IEPs list
  │   ├── Upcoming meetings
  │   └── Quick statistics
  ├── StudentManagement
  │   ├── Enrollment form
  │   ├── Student list
  │   ├── Edit/delete actions
  │   └── Filtering
  ├── IEPGoals
  │   ├── Goal creation
  │   ├── Category classification
  │   ├── Target date setting
  │   └── Objective tracking
  ├── ProgressReport
  │   ├── Report generation
  │   ├── Period selection
  │   ├── Goal progress
  │   └── Export functionality
  └── [admin/settings components]
```

### Backend Layer
```
Server (app.js)
  ├── Auth Routes
  ├── IEP Routes (/ieps)
  │   ├── CRUD: Create, read, update, delete
  │   ├── Filtering: By school, by student
  │   └── Status: Draft, active, inactive, expired
  ├── Student Routes (/students)
  │   ├── CRUD: Enrollment management
  │   ├── Grading: Grade tracking
  │   └── Filtering: By school, by grade
  ├── Goal Routes (/goals)
  │   ├── CRUD: Goal management
  │   ├── Progress: Update percentage
  │   └── Status: Not started, on-track, at-risk, completed
  ├── Parent Routes (/parents)
  │   ├── CRUD: Parent management
  │   ├── Consent: Tracking & dates
  │   └── Linking: To students
  └── Progress Routes (/progress)
      ├── Reporting: Create reports
      ├── Tracking: Goal progress
      └── Summaries: Generate summaries
```

---

## API Endpoints Summary

### IEPs (7)
- `GET /ieps` - List all
- `POST /ieps` - Create
- `GET /ieps/:id` - Get details
- `PUT /ieps/:id` - Update
- `DELETE /ieps/:id` - Delete
- `GET /ieps/school/:schoolId` - Filter
- `GET /ieps/student/:studentId` - Filter

### Students (6)
- `GET /students` - List all
- `POST /students` - Enroll
- `GET /students/:id` - Get profile
- `PUT /students/:id` - Update
- `DELETE /students/:id` - Remove
- `GET /students/school/:schoolId` - Filter

### Goals (6)
- `GET /goals` - List all
- `POST /goals` - Create
- `GET /goals/:id` - Get details
- `PUT /goals/:id` - Update
- `DELETE /goals/:id` - Delete
- `PATCH /goals/:id/progress` - Update progress

### Parents (6)
- `GET /parents` - List all
- `POST /parents` - Add parent
- `GET /parents/:id` - Get details
- `PUT /parents/:id` - Update
- `DELETE /parents/:id` - Delete
- `GET /parents/student/:studentId` - Filter

### Progress (6)
- `GET /progress/:iepId` - Get progress
- `POST /progress` - Create report
- `GET /progress/reports/:iepId` - All reports
- `PUT /progress/goal/:goalId` - Update goal
- `GET /progress/summary/:iepId` - Summary
- `PATCH /progress/:id/progress` - Percentage

---

## Database Schema

### IEP
```javascript
{
  studentId, grade, status, startDate, endDate,
  nextMeeting, goals[], objectives[], annotations,
  documents[], createdBy, timestamps
}
```

### Goal
```javascript
{
  iepId, description, category, status, targetDate,
  objectives[], observations[], progressPercentage,
  createdBy, timestamps
}
```

### Student
```javascript
{
  firstName, lastName, grade, studentId (unique),
  dateOfBirth, schoolId, ieps[], parents[],
  disabilities[], specialNeeds, notes, timestamps
}
```

### Parent
```javascript
{
  firstName, lastName, email, phone, relationship,
  studentId, schoolId, consentGiven, consentDate,
  communicationPreference, timestamps
}
```

### ProgressReport
```javascript
{
  iepId, period, goals[], notes,
  createdBy, timestamps
}
```

---

## Development Conventions

### File Naming
- Components: PascalCase (StudentManagement.jsx)
- Styles: Match component (StudentManagement.css)
- Routes: camelCase (studentRoutes.js)
- Models: PascalCase (Student.js)

### Code Organization
- One component per file
- Styles in separate CSS file
- Reusable logic in utils/
- Context for shared state

### Coding Standards
- Use arrow functions
- Use const/let
- Add JSDoc comments
- Keep components focused
- Handle errors gracefully

---

## Component Development

### Creating New Component
```javascript
// 1. Create component file
export default function MyComponent({ prop1, prop2 }) {
  const [state, setState] = useState(null);
  
  return (
    <div className="my-component">
      {/* JSX */}
    </div>
  );
}

// 2. Create matching CSS
.my-component {
  /* styles */
}

// 3. Import and use
import MyComponent from './components/MyComponent';
```

### Component Checklist
- [ ] Responsive design
- [ ] Dark theme support
- [ ] Accessibility (WCAG 2.1 AA)
- [ ] Error handling
- [ ] Loading states
- [ ] Validation
- [ ] Documentation

---

## State Management

### Global State (AuthContext)
- Current user
- Authentication status
- User role
- Token management

### Local Component State
- Form data
- Loading states
- Error messages
- UI state (modals, dropdowns)

---

## API Integration

### Fetch Pattern
```javascript
const fetchStudents = async () => {
  try {
    setLoading(true);
    const response = await fetch('/api/students', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();
    setStudents(data.data);
  } catch (error) {
    setError(error.message);
  } finally {
    setLoading(false);
  }
};
```

### Error Handling
```javascript
if (error) return <ErrorMessage error={error} />;
if (loading) return <LoadingSpinner />;
if (!data) return <EmptyState />;
```

---

## Testing & Validation

### Manual Testing Checklist
- [ ] All CRUD operations work
- [ ] Filtering and searching works
- [ ] Form validation works
- [ ] Error messages display
- [ ] Responsive on all devices
- [ ] Dark theme works
- [ ] Authentication enforced

### Test Scenarios
1. Create student and IEP
2. Set goals for IEP
3. Track progress
4. Generate report
5. Filter by student/school
6. Verify parent access
7. Check admin features

---

## Performance Optimization

### Frontend
- Lazy loading components
- Memoize expensive computations
- Optimize re-renders
- CSS minification
- Image optimization

### Backend
- Database indexes on frequently queried fields
- Pagination for large datasets
- Query optimization
- Caching strategies
- Connection pooling

---

## Security Best Practices

### Authentication
- JWT tokens with expiration
- Role-based access control
- Protected routes
- Secure token storage

### Data Protection
- Input validation
- Output encoding
- Encryption for sensitive data
- Audit logging
- Regular backups

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| API not responding | Check backend running, verify CORS |
| Auth fails | Check JWT_SECRET, verify token format |
| Styles not applied | Check CSS import, verify selector |
| Dark theme broken | Check data-theme attribute |
| Database connection error | Check MongoDB running, verify URI |

---

## Future Enhancements

### Phase 2
- PDF export for IEPs
- Email notifications
- Parent portal
- Advanced analytics

### Phase 3
- Mobile app
- Document management
- Video meetings
- AI progress prediction

---

## Resources

- [React Docs](https://react.dev)
- [Express Guide](https://expressjs.com)
- [MongoDB Docs](https://docs.mongodb.com)
- [Mongoose Guide](https://mongoosejs.com)

---

**Last Updated**: March 2026
**Version**: 1.0.0

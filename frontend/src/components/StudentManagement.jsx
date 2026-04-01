import "./StudentManagement.css";

export default function StudentManagement() {
  return (
    <main className="page">
      <h1>Student Management</h1>
      <div className="card">
        <p>Recovered student enrollment and profile management view.</p>
        <div className="stack" style={{ marginTop: 10 }}>
          <input placeholder="Search by name or ID" />
          <select defaultValue="all">
            <option value="all">All Grades</option>
            <option value="grade-1">Grade 1</option>
            <option value="grade-2">Grade 2</option>
          </select>
          <button type="button">Add Student</button>
        </div>
      </div>
    </main>
  );
}

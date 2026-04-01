import "./ProgressReport.css";

export default function ProgressReport() {
  return (
    <main className="page">
      <h1>Progress Reports</h1>
      <div className="card">
        <p>Recovered reporting and observation summary interface.</p>
        <div className="grid" style={{ marginTop: 12 }}>
          <div className="mini">Quarterly: 68%</div>
          <div className="mini">Semester: 61%</div>
          <div className="mini">Annual: 57%</div>
        </div>
        <textarea rows="4" style={{ marginTop: 10 }} placeholder="Observations and recommendations" />
      </div>
    </main>
  );
}

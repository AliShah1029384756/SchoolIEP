import "./IEPGoals.css";

export default function IEPGoals() {
  return (
    <main className="page">
      <h1>IEP Goals</h1>
      <div className="card">
        <p>Recovered goal planning and status tracking section.</p>
        <div className="stack" style={{ marginTop: 10 }}>
          <input placeholder="Goal description" />
          <select defaultValue="academic">
            <option value="academic">Academic</option>
            <option value="behavioral">Behavioral</option>
            <option value="social">Social</option>
            <option value="communication">Communication</option>
          </select>
          <input type="date" />
          <button type="button">Save Goal</button>
        </div>
      </div>
    </main>
  );
}

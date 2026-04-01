import "./IEPDashboard.css";

export default function IEPDashboard() {
  return (
    <main className="page">
      <h1>SchoolIEP Dashboard</h1>
      <div className="grid">
        <section className="card stat"><h3>Total IEPs</h3><p>42</p></section>
        <section className="card stat"><h3>Active Plans</h3><p>33</p></section>
        <section className="card stat"><h3>Upcoming Meetings</h3><p>7 this week</p></section>
      </div>
      <div className="grid" style={{ marginTop: 12 }}>
        <section className="card"><h3>Priority Students</h3><ul><li>Ayaan - Behavior goal at risk</li><li>Sara - Communication target due</li></ul></section>
        <section className="card"><h3>Recent Activity</h3><ul><li>3 IEP updates submitted</li><li>5 parent notes added</li></ul></section>
      </div>
    </main>
  );
}

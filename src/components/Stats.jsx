export default function Stats({ readings }) {
  if (readings.length === 0) {
    return (
      <div className="stats-row">
        {['Avg BP', 'Avg Heart Rate', 'Readings'].map(label => (
          <div key={label} className="stat-card">
            <div className="stat-label">{label}</div>
            <div className="stat-value">—</div>
          </div>
        ))}
      </div>
    )
  }

  const avgSys = Math.round(readings.reduce((s, r) => s + r.systolic,  0) / readings.length)
  const avgDia = Math.round(readings.reduce((s, r) => s + r.diastolic, 0) / readings.length)
  const avgHR  = Math.round(readings.reduce((s, r) => s + r.heartRate, 0) / readings.length)

  return (
    <div className="stats-row">
      <div className="stat-card">
        <div className="stat-label">Avg Blood Pressure</div>
        <div className="stat-value bp">{avgSys}/{avgDia}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Avg Heart Rate</div>
        <div className="stat-value hr">{avgHR} <span style={{ fontSize: '0.75rem', fontWeight: 400 }}>bpm</span></div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Total Readings</div>
        <div className="stat-value cnt">{readings.length}</div>
      </div>
    </div>
  )
}

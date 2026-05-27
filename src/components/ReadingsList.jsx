import { format, parseISO } from 'date-fns'

function classifyBP(sys, dia) {
  if (sys >= 180 || dia >= 120) return { label: 'Crisis',    cls: 'bp-crisis'  }
  if (sys >= 140 || dia >= 90)  return { label: 'High II',   cls: 'bp-high2'   }
  if (sys >= 130 || dia >= 80)  return { label: 'High I',    cls: 'bp-high1'   }
  if (sys >= 120)               return { label: 'Elevated',  cls: 'bp-elevated' }
  return                               { label: 'Normal',    cls: 'bp-normal'  }
}

export default function ReadingsList({ readings, onDelete }) {
  const sorted = [...readings].sort((a, b) => b.timestamp - a.timestamp)

  if (sorted.length === 0) {
    return (
      <div className="card">
        <div className="card-title">All Readings</div>
        <div className="no-readings">No readings yet — add one to get started.</div>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="card-title">All Readings ({sorted.length})</div>
      <div className="table-wrap">
        <table className="readings-table">
          <thead>
            <tr>
              <th>Date & Time</th>
              <th>Blood Pressure</th>
              <th>Heart Rate</th>
              <th>Classification</th>
              <th>Conditions</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {sorted.map(r => {
              const { label, cls } = classifyBP(r.systolic, r.diastolic)
              const conditions = []
              if (r.onMedication) conditions.push(<span key="med" className="tag tag-med">Medication</span>)
              if (r.hadCaffeine)  conditions.push(<span key="caf" className="tag tag-caf">Caffeine</span>)
              if (!r.onMedication && !r.hadCaffeine) conditions.push(<span key="none" className="tag tag-none">None</span>)

              return (
                <tr key={r.id}>
                  <td>
                    <div style={{ fontWeight: 500 }}>
                      {format(parseISO(r.date), 'MMM d, yyyy')}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#a0aec0' }}>{r.time}</div>
                  </td>
                  <td>
                    <span className="bp-val">{r.systolic}/{r.diastolic}</span>
                    <span style={{ fontSize: '0.75rem', color: '#a0aec0', marginLeft: 4 }}>mmHg</span>
                  </td>
                  <td>
                    <span style={{ color: '#e53e3e', fontWeight: 600 }}>{r.heartRate}</span>
                    <span style={{ fontSize: '0.75rem', color: '#a0aec0', marginLeft: 4 }}>bpm</span>
                  </td>
                  <td>
                    <span className={`bp-class ${cls}`}>{label}</span>
                  </td>
                  <td>{conditions}</td>
                  <td>
                    <button
                      className="btn-delete"
                      title="Delete reading"
                      onClick={() => onDelete(r.id)}
                    >
                      ×
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

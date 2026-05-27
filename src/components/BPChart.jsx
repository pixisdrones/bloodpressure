import { useState, useMemo } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Legend,
} from 'recharts'
import { format, subDays, parseISO } from 'date-fns'

const RANGE_OPTIONS = [
  { value: '7',   label: 'Last 7 days' },
  { value: '30',  label: 'Last 30 days' },
  { value: '90',  label: 'Last 90 days' },
  { value: 'all', label: 'All time' },
]

const CONDITION_OPTIONS = [
  { value: 'all',        label: 'All readings' },
  { value: 'med',        label: 'On medication' },
  { value: 'caffeine',   label: 'Had caffeine' },
  { value: 'none',       label: 'No medication / no caffeine' },
]

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: '#fff',
      border: '1px solid #e2e8f0',
      borderRadius: 8,
      padding: '10px 14px',
      fontSize: '0.82rem',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    }}>
      <div style={{ fontWeight: 600, marginBottom: 6, color: '#2d3748' }}>{label}</div>
      {payload.map(p => (
        <div key={p.dataKey} style={{ color: p.color, marginBottom: 2 }}>
          {p.name}: <strong>{p.value}</strong>
          {p.dataKey !== 'heartRate' ? ' mmHg' : ' bpm'}
        </div>
      ))}
    </div>
  )
}

export default function BPChart({ readings }) {
  const [range, setRange]     = useState('30')
  const [condition, setCond]  = useState('all')

  const filtered = useMemo(() => {
    let data = [...readings].sort((a, b) => a.timestamp - b.timestamp)

    if (range !== 'all') {
      const cutoff = subDays(new Date(), parseInt(range)).getTime()
      data = data.filter(r => r.timestamp >= cutoff)
    }

    if (condition === 'med')      data = data.filter(r => r.onMedication)
    if (condition === 'caffeine') data = data.filter(r => r.hadCaffeine)
    if (condition === 'none')     data = data.filter(r => !r.onMedication && !r.hadCaffeine)

    return data.map(r => ({
      ...r,
      label: `${r.date} ${r.time}`,
      displayDate: format(parseISO(r.date), 'MMM d') + ' ' + r.time,
    }))
  }, [readings, range, condition])

  return (
    <div className="card">
      <div className="card-title">Blood Pressure Over Time</div>

      <div className="chart-filters">
        <div className="filter-group">
          <span>Range</span>
          <select value={range} onChange={e => setRange(e.target.value)}>
            {RANGE_OPTIONS.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <span>Filter</span>
          <select value={condition} onChange={e => setCond(e.target.value)}>
            {CONDITION_OPTIONS.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="chart-legend">
        <div className="legend-item">
          <div className="legend-line" style={{ background: '#3182ce' }} />
          Systolic
        </div>
        <div className="legend-item">
          <div className="legend-line" style={{ background: '#68d391' }} />
          Diastolic
        </div>
        <div className="legend-item">
          <div className="legend-line" style={{ background: '#fc8181', borderStyle: 'dashed' }} />
          Heart Rate
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="chart-empty">No readings match the current filters</div>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={filtered} margin={{ top: 6, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f4f8" />
            <XAxis
              dataKey="displayDate"
              tick={{ fontSize: 11, fill: '#a0aec0' }}
              tickLine={false}
              axisLine={{ stroke: '#e2e8f0' }}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#a0aec0' }}
              tickLine={false}
              axisLine={false}
              domain={['auto', 'auto']}
            />
            <Tooltip content={<CustomTooltip />} />
            {/* Normal systolic upper boundary */}
            <ReferenceLine y={120} stroke="#c6f6d5" strokeDasharray="4 4" label={{ value: '120', position: 'right', fontSize: 10, fill: '#38a169' }} />
            {/* High systolic threshold */}
            <ReferenceLine y={140} stroke="#fed7aa" strokeDasharray="4 4" label={{ value: '140', position: 'right', fontSize: 10, fill: '#dd6b20' }} />
            <Line
              type="monotone"
              dataKey="systolic"
              name="Systolic"
              stroke="#3182ce"
              strokeWidth={2}
              dot={{ r: 3, fill: '#3182ce' }}
              activeDot={{ r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="diastolic"
              name="Diastolic"
              stroke="#38a169"
              strokeWidth={2}
              dot={{ r: 3, fill: '#38a169' }}
              activeDot={{ r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="heartRate"
              name="Heart Rate"
              stroke="#e53e3e"
              strokeWidth={1.5}
              strokeDasharray="4 3"
              dot={{ r: 2, fill: '#e53e3e' }}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}

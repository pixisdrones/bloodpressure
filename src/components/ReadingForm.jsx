import { useState } from 'react'
import { format } from 'date-fns'

const defaultForm = () => {
  const now = new Date()
  return {
    date: format(now, 'yyyy-MM-dd'),
    time: format(now, 'HH:mm'),
    systolic: '',
    diastolic: '',
    heartRate: '',
    onMedication: false,
    hadCaffeine: false,
  }
}

export default function ReadingForm({ onAdd }) {
  const [form, setForm] = useState(defaultForm)

  function set(field, value) {
    setForm(f => ({ ...f, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const sys = parseInt(form.systolic)
    const dia = parseInt(form.diastolic)
    const hr  = parseInt(form.heartRate)
    if (!sys || !dia || sys < 60 || sys > 250 || dia < 40 || dia > 150) return
    if (!hr || hr < 30 || hr > 220) return

    onAdd({
      id: crypto.randomUUID(),
      date: form.date,
      time: form.time,
      systolic: sys,
      diastolic: dia,
      heartRate: hr,
      onMedication: form.onMedication,
      hadCaffeine: form.hadCaffeine,
      timestamp: new Date(`${form.date}T${form.time}`).getTime(),
    })

    setForm(defaultForm)
  }

  return (
    <div className="card">
      <div className="card-title">Log Reading</div>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              value={form.date}
              onChange={e => set('date', e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Time</label>
            <input
              type="time"
              value={form.time}
              onChange={e => set('time', e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Systolic (mmHg)</label>
            <input
              type="number"
              placeholder="120"
              min="60" max="250"
              value={form.systolic}
              onChange={e => set('systolic', e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Diastolic (mmHg)</label>
            <input
              type="number"
              placeholder="80"
              min="40" max="150"
              value={form.diastolic}
              onChange={e => set('diastolic', e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-row" style={{ gridTemplateColumns: '1fr' }}>
          <div className="form-group">
            <label>Heart Rate (bpm)</label>
            <input
              type="number"
              placeholder="72"
              min="30" max="220"
              value={form.heartRate}
              onChange={e => set('heartRate', e.target.value)}
              required
            />
          </div>
        </div>

        <span className="checkboxes-label">Conditions</span>
        <div className="checkbox-group">
          <label className="checkbox-item">
            <input
              type="checkbox"
              checked={form.onMedication}
              onChange={e => set('onMedication', e.target.checked)}
            />
            On medication
          </label>
          <label className="checkbox-item">
            <input
              type="checkbox"
              checked={form.hadCaffeine}
              onChange={e => set('hadCaffeine', e.target.checked)}
            />
            Had caffeine
          </label>
        </div>

        <button type="submit" className="btn-submit">Add Reading</button>
      </form>
    </div>
  )
}

import { useState, useEffect } from 'react'
import './App.css'
import ReadingForm  from './components/ReadingForm'
import BPChart      from './components/BPChart'
import ReadingsList from './components/ReadingsList'
import Stats        from './components/Stats'

const STORAGE_KEY = 'bp_readings'

function loadReadings() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

function saveReadings(readings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(readings))
}

export default function App() {
  const [readings, setReadings] = useState(loadReadings)

  useEffect(() => {
    saveReadings(readings)
  }, [readings])

  function addReading(reading) {
    setReadings(prev => [...prev, reading])
  }

  function deleteReading(id) {
    setReadings(prev => prev.filter(r => r.id !== id))
  }

  return (
    <div className="app">
      <header className="app-header">
        <span className="heart-icon">❤️</span>
        <h1>Blood Pressure Tracker</h1>
      </header>

      <div className="main-grid">
        <ReadingForm onAdd={addReading} />

        <div className="right-col">
          <Stats readings={readings} />
          <BPChart readings={readings} />
          <ReadingsList readings={readings} onDelete={deleteReading} />
        </div>
      </div>
    </div>
  )
}

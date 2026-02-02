import React from 'react'
import './StatCard.css'

export default function StatCard({ title, value, color, percent }) {
  return (
    <div className="stat-card">
      <div className="stat-header">
        <h3>{title}</h3>
        {percent && (
          <span
            className={`percent ${
              percent.includes('-') ? 'red' : 'green'
            }`}
          >
            {percent}
          </span>
        )}
      </div>
      <p className={`value ${color}`}>{value}</p>
    </div>
  )
}

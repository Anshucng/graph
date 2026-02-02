import React from 'react'
import StatCard from './components/StatCard'
import RevenueChart from './components/RevenueChart'
import './App.css'

export default function App() {
  return (
    <div className="dashboard">
      <header className="header">
        <h1 className="logo">Sales Details</h1>
      </header>

      <div className="cards">
        <StatCard title="Sales" value="708" color="green" percent="+25%" />
        <StatCard title="Sales Lost" value="Rs.45000" color="red" percent="-1.9%" />
        <StatCard title="Orders" value="2032" color="blue" />
        <StatCard title="Customers" value="501" color="blue" />
      </div>

      <div className="chart-container">
        <h2>Total Revenue</h2>
        <RevenueChart />
      </div>
    </div>
  )
}

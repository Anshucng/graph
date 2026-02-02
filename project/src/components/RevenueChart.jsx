import React from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const data = [
  { month: 'Jan', revenue: 20 },
  { month: 'Feb', revenue: 10 },
  { month: 'Mar', revenue: 200 },
  { month: 'Apr', revenue: 150 },
  { month: 'May', revenue: 300 },
  { month: 'Jun', revenue: 250 },
  { month: 'Jul', revenue: 400 },
  { month: 'Aug', revenue: 200 },
  { month: 'Sep', revenue: 500 },
]

export default function RevenueChart() {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis dataKey="month" stroke="#aaa" />
          <YAxis stroke="#aaa" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1a1a1a',
              border: 'none',
              color: '#fff',
            }}
          />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#3b82f6"
            strokeWidth={3}
            dot={{ fill: '#3b82f6', r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

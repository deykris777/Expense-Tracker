'use client'

import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, LineChart, Line, CartesianGrid, Legend
} from 'recharts'
import { Download } from 'lucide-react'
import Papa from 'papaparse'
import { useCurrency } from '@/context/CurrencyContext'

type Expense = {
  id: string
  amount: number
  category: string
  description: string | null
  date: string
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#6366f1', '#14b8a6']

const CustomTooltip = ({ active, payload, label, formatter }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1e293b] border border-white/10 rounded-xl px-4 py-3 shadow-xl">
        {label && <p className="text-gray-400 text-xs mb-1">{label}</p>}
        {payload.map((p: any, i: number) => (
          <p key={i} className="text-white font-semibold text-sm">
            {p.name ? `${p.name}: ` : ''}{formatter ? formatter(p.value) : p.value}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function DashboardCharts({ expenses }: { expenses: Expense[] }) {
  const { formatAmount, symbol } = useCurrency()

  const categoryMap = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + Number(exp.amount)
    return acc
  }, {} as Record<string, number>)

  const pieData = Object.entries(categoryMap)
    .sort((a, b) => b[1] - a[1])
    .map(([name, value]) => ({ name, value }))

  // Group by YYYY-MM
  const monthlyMap = expenses.reduce((acc, exp) => {
    const month = exp.date.substring(0, 7)
    acc[month] = (acc[month] || 0) + Number(exp.amount)
    return acc
  }, {} as Record<string, number>)

  const barData = Object.entries(monthlyMap)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([month, total]) => ({
      month: new Date(month + '-01').toLocaleString('default', { month: 'short', year: '2-digit' }),
      total,
    }))

  // Daily trend for current month
  const currentMonth = new Date().toISOString().substring(0, 7)
  const dailyMap = expenses
    .filter((e) => e.date.startsWith(currentMonth))
    .reduce((acc, exp) => {
      acc[exp.date] = (acc[exp.date] || 0) + Number(exp.amount)
      return acc
    }, {} as Record<string, number>)

  const trendData = Object.entries(dailyMap)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([date, total]) => ({
      day: new Date(date).getDate(),
      total,
    }))

  const downloadCSV = () => {
    const csv = Papa.unparse(expenses)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `expenses_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  if (expenses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-card border border-card-border rounded-2xl">
        <div className="text-5xl mb-4">📊</div>
        <p className="text-gray-400 text-lg">No expenses found.</p>
        <p className="text-gray-500 mt-2 text-sm">Add some expenses to see your analytics.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-end">
        <button
          id="export-csv-btn"
          onClick={downloadCSV}
          className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white font-medium py-2 px-4 rounded-lg transition-colors border border-white/10"
        >
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div className="bg-card border border-card-border p-6 rounded-2xl">
          <h3 className="text-lg font-semibold text-white mb-6">Expenses by Category</h3>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={100}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip formatter={formatAmount} />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-3 mt-4 justify-center">
            {pieData.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-1.5 text-xs text-gray-400">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                <span>{entry.name}</span>
                <span className="text-gray-600">({formatAmount(entry.value)})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bg-card border border-card-border p-6 rounded-2xl">
          <h3 className="text-lg font-semibold text-white mb-6">Monthly Spending</h3>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} barSize={32}>
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => formatAmount(v).split('.')[0]} // Shorten for axis
                  width={65}
                />
                <Tooltip content={<CustomTooltip formatter={formatAmount} />} />
                <Bar dataKey="total" fill="var(--primary)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Daily trend for current month */}
      {trendData.length > 1 && (
        <div className="bg-card border border-card-border p-6 rounded-2xl">
          <h3 className="text-lg font-semibold text-white mb-1">This Month — Daily Spending Trend</h3>
          <p className="text-xs text-gray-500 mb-6">{new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}</p>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis
                  dataKey="day"
                  stroke="#94a3b8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  label={{ value: 'Day', position: 'insideRight', offset: 10, fill: '#94a3b8', fontSize: 11 }}
                />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => formatAmount(v).split('.')[0]}
                  width={65}
                />
                <Tooltip content={<CustomTooltip formatter={formatAmount} />} />
                <Line
                  type="monotone"
                  dataKey="total"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  dot={{ fill: '#10b981', r: 4, strokeWidth: 0 }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  )
}

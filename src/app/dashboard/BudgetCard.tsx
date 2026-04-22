'use client'

import { useState, useEffect } from 'react'
import { useCurrency } from '@/context/CurrencyContext'
import { Target, Pencil, Check } from 'lucide-react'

export default function BudgetCard({ totalSpent }: { totalSpent: number }) {
  const { formatAmount } = useCurrency()
  const [budget, setBudget] = useState<number | null>(null)
  const [editing, setEditing] = useState(false)
  const [inputVal, setInputVal] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('expense-monthly-budget')
    if (saved) setBudget(parseFloat(saved))
  }, [])

  const saveBudget = () => {
    const val = parseFloat(inputVal)
    if (!isNaN(val) && val > 0) {
      setBudget(val)
      localStorage.setItem('expense-monthly-budget', val.toString())
    }
    setEditing(false)
    setInputVal('')
  }

  const percentage = budget ? Math.min((totalSpent / budget) * 100, 100) : 0
  const isOver = budget ? totalSpent > budget : false
  const remaining = budget ? budget - totalSpent : 0

  const barColor = percentage < 60
    ? 'bg-emerald-500'
    : percentage < 85
    ? 'bg-amber-500'
    : 'bg-red-500'

  return (
    <div className="bg-card border border-card-border p-6 rounded-2xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-purple-400" />
          <h3 className="text-sm font-medium text-gray-400">Monthly Budget</h3>
        </div>
        {!editing && (
          <button
            id="edit-budget-btn"
            onClick={() => { setEditing(true); setInputVal(budget?.toString() ?? '') }}
            className="text-gray-500 hover:text-gray-300 transition-colors"
          >
            <Pencil className="w-4 h-4" />
          </button>
        )}
      </div>

      {editing ? (
        <div className="flex items-center gap-2 mt-2">
          <input
            id="budget-input"
            type="number"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && saveBudget()}
            autoFocus
            className="flex-1 bg-black/40 border border-white/10 rounded-lg px-3 py-1.5 text-white text-lg focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            placeholder="Enter budget..."
          />
          <button
            id="save-budget-btn"
            onClick={saveBudget}
            className="bg-purple-600 hover:bg-purple-500 p-2 rounded-lg transition-colors"
          >
            <Check className="w-4 h-4 text-white" />
          </button>
        </div>
      ) : budget ? (
        <div className="space-y-3">
          <p className="text-3xl font-bold text-white">{formatAmount(budget)}</p>
          <div className="w-full bg-black/40 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-500 ${barColor}`}
              style={{ width: `${percentage}%` }}
            />
          </div>
          <div className="flex justify-between text-xs">
            <span className={isOver ? 'text-red-400 font-medium' : 'text-gray-500'}>
              {isOver
                ? `Over by ${formatAmount(Math.abs(remaining))}`
                : `${formatAmount(remaining)} left`}
            </span>
            <span className={`font-medium ${isOver ? 'text-red-400' : 'text-gray-400'}`}>
              {percentage.toFixed(0)}%
            </span>
          </div>
        </div>
      ) : (
        <button
          id="set-budget-btn"
          onClick={() => setEditing(true)}
          className="mt-2 text-sm text-purple-400 hover:text-purple-300 transition-colors underline underline-offset-2"
        >
          Set a monthly budget
        </button>
      )}
    </div>
  )
}

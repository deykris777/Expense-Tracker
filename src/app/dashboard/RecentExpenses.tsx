'use client'

import { useCurrency } from '@/context/CurrencyContext'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

type Expense = {
  id: string
  amount: number
  category: string
  description: string | null
  date: string
}

export default function RecentExpenses({ expenses }: { expenses: Expense[] }) {
  const { formatAmount } = useCurrency()
  const recent = expenses.slice(0, 5)

  return (
    <div className="bg-card border border-card-border rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Recent Transactions</h3>
        <Link 
          href="/dashboard/expenses" 
          className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors"
        >
          View all <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="space-y-4">
        {recent.length === 0 ? (
          <p className="text-center py-4 text-gray-500 text-sm italic">No recent transactions.</p>
        ) : (
          recent.map((expense) => (
            <div key={expense.id} className="flex items-center justify-between group">
              <div className="flex flex-col">
                <span className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors">
                  {expense.description || expense.category}
                </span>
                <span className="text-xs text-gray-500">
                  {new Date(expense.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} • {expense.category}
                </span>
              </div>
              <span className="text-sm font-bold text-white">
                {formatAmount(Number(expense.amount))}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

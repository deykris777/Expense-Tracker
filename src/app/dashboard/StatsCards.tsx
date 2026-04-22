'use client'

import { useCurrency } from '@/context/CurrencyContext'
import { TrendingUp, Receipt, Flame, CalendarDays } from 'lucide-react'

type Expense = {
  id: string
  amount: number
  category: string
  description: string | null
  date: string
}

export default function StatsCards({
  expenses,
  totalSpent,
}: {
  expenses: Expense[]
  totalSpent: number
}) {
  const { formatAmount } = useCurrency()

  // Top spending category
  const categoryMap = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + Number(exp.amount)
    return acc
  }, {} as Record<string, number>)

  const topCategory = Object.entries(categoryMap).sort((a, b) => b[1] - a[1])[0]

  // Average daily spend (based on days that have expenses)
  const uniqueDays = new Set(expenses.map((e) => e.date)).size
  const avgDaily = uniqueDays > 0 ? totalSpent / uniqueDays : 0

  // This month total
  const currentMonth = new Date().toISOString().substring(0, 7)
  const thisMonthTotal = expenses
    .filter((e) => e.date.startsWith(currentMonth))
    .reduce((acc, e) => acc + Number(e.amount), 0)

  const stats = [
    {
      label: 'Total Spent',
      value: formatAmount(totalSpent),
      sub: `${expenses.length} transaction${expenses.length !== 1 ? 's' : ''}`,
      icon: <Receipt className="w-5 h-5 text-blue-400" />,
      gradient: 'from-blue-500/20 to-indigo-500/10',
      border: 'border-blue-500/20',
    },
    {
      label: 'This Month',
      value: formatAmount(thisMonthTotal),
      sub: new Date().toLocaleString('default', { month: 'long', year: 'numeric' }),
      icon: <CalendarDays className="w-5 h-5 text-emerald-400" />,
      gradient: 'from-emerald-500/20 to-teal-500/10',
      border: 'border-emerald-500/20',
    },
    {
      label: 'Avg. Daily Spend',
      value: formatAmount(avgDaily),
      sub: `Across ${uniqueDays} days with expenses`,
      icon: <TrendingUp className="w-5 h-5 text-amber-400" />,
      gradient: 'from-amber-500/20 to-orange-500/10',
      border: 'border-amber-500/20',
    },
    {
      label: 'Top Category',
      value: topCategory ? topCategory[0] : '—',
      sub: topCategory ? formatAmount(topCategory[1]) : 'No expenses yet',
      icon: <Flame className="w-5 h-5 text-pink-400" />,
      gradient: 'from-pink-500/20 to-rose-500/10',
      border: 'border-pink-500/20',
    },
  ]

  return (
    <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`bg-gradient-to-br ${stat.gradient} border ${stat.border} p-5 rounded-2xl flex flex-col gap-3`}
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">{stat.label}</p>
            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
              {stat.icon}
            </div>
          </div>
          <p className="text-2xl font-bold text-white leading-none">{stat.value}</p>
          <p className="text-xs text-gray-500">{stat.sub}</p>
        </div>
      ))}
    </div>
  )
}

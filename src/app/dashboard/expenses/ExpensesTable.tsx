'use client'

import { useState } from 'react'
import { useCurrency } from '@/context/CurrencyContext'
import { DeleteButton } from './DeleteButton'
import EditExpenseModal from './EditExpenseModal'
import { Search, Filter } from 'lucide-react'

type Expense = {
  id: string
  amount: number
  category: string
  description: string | null
  date: string
}

const CATEGORY_COLORS: Record<string, string> = {
  Food: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
  Transport: 'bg-blue-500/15 text-blue-400 border-blue-500/20',
  Housing: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  Utilities: 'bg-purple-500/15 text-purple-400 border-purple-500/20',
  Entertainment: 'bg-pink-500/15 text-pink-400 border-pink-500/20',
  Healthcare: 'bg-red-500/15 text-red-400 border-red-500/20',
  Shopping: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/20',
  Other: 'bg-gray-500/15 text-gray-400 border-gray-500/20',
}

const defaultColor = 'bg-indigo-500/15 text-indigo-400 border-indigo-500/20'

function formatDate(dateStr: string) {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function ExpensesTable({ expenses }: { expenses: Expense[] }) {
  const { formatAmount } = useCurrency()
  const [search, setSearch] = useState('')
  const [filterCategory, setFilterCategory] = useState('All')
  const [sortDir, setSortDir] = useState<'desc' | 'asc'>('desc')

  const categories = ['All', ...Array.from(new Set(expenses.map((e) => e.category)))]

  const filtered = expenses
    .filter((e) => {
      const matchCat = filterCategory === 'All' || e.category === filterCategory
      const matchSearch =
        search.trim() === '' ||
        e.description?.toLowerCase().includes(search.toLowerCase()) ||
        e.category.toLowerCase().includes(search.toLowerCase())
      return matchCat && matchSearch
    })
    .sort((a, b) =>
      sortDir === 'desc'
        ? b.date.localeCompare(a.date)
        : a.date.localeCompare(b.date)
    )

  const filteredTotal = filtered.reduce((acc, e) => acc + Number(e.amount), 0)

  return (
    <div className="flex flex-col gap-4">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            id="expense-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search expenses..."
            className="w-full pl-9 pr-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
        </div>

        <div className="relative">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <select
            id="expense-category-filter"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="pl-9 pr-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-white text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-primary/40 cursor-pointer"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <button
          id="sort-direction-btn"
          onClick={() => setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'))}
          className="px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-gray-300 hover:text-white text-sm transition-colors whitespace-nowrap"
        >
          Date {sortDir === 'desc' ? '↓ Newest' : '↑ Oldest'}
        </button>
      </div>

      {/* Summary row */}
      {filtered.length > 0 && (
        <div className="flex items-center justify-between px-2">
          <p className="text-xs text-gray-500">
            Showing <span className="text-gray-300">{filtered.length}</span> expense{filtered.length !== 1 ? 's' : ''}
          </p>
          <p className="text-xs text-gray-500">
            Total:{' '}
            <span className="text-white font-semibold">{formatAmount(filteredTotal)}</span>
          </p>
        </div>
      )}

      {/* Table */}
      <div className="bg-card border border-card-border rounded-2xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-black/40 border-b border-card-border">
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider w-32">Date</th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Description</th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider w-40">Category</th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right w-36">Amount</th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-center w-28">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-16 text-center text-gray-500">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <span className="text-4xl">🔍</span>
                      <p className="text-base">No matching expenses.</p>
                      {search || filterCategory !== 'All' ? (
                        <button
                          onClick={() => { setSearch(''); setFilterCategory('All') }}
                          className="text-sm text-blue-400 hover:underline"
                        >
                          Clear filters
                        </button>
                      ) : (
                        <p className="text-sm mt-1">Add your first expense to get started.</p>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((expense) => (
                  <tr
                    key={expense.id}
                    className="border-b border-card-border/50 hover:bg-white/[0.03] transition-colors group"
                  >
                    <td className="p-4 text-sm text-gray-400 whitespace-nowrap">{formatDate(expense.date)}</td>
                    <td className="p-4 text-sm text-white">
                      {expense.description || (
                        <span className="text-gray-600 italic">No description</span>
                      )}
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-1 border rounded-md text-xs font-medium ${
                          CATEGORY_COLORS[expense.category] ?? defaultColor
                        }`}
                      >
                        {expense.category}
                      </span>
                    </td>
                    <td className="p-4 text-right font-semibold text-white tabular-nums">
                      {formatAmount(Number(expense.amount))}
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <EditExpenseModal expense={expense} />
                        <DeleteButton id={expense.id} />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

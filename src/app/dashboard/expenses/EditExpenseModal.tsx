'use client'

import { useState } from 'react'
import { updateExpense } from './actions'
import { Pencil, X } from 'lucide-react'
import { useCurrency } from '@/context/CurrencyContext'

const CATEGORIES = [
  'Food',
  'Transport',
  'Housing',
  'Utilities',
  'Entertainment',
  'Healthcare',
  'Shopping',
  'Other',
]

type Expense = {
  id: string
  amount: number
  category: string
  description: string | null
  date: string
}

export default function EditExpenseModal({ expense }: { expense: Expense }) {
  const [isOpen, setIsOpen] = useState(false)
  const [pending, setPending] = useState(false)
  const { symbol, convertToBase, convertToDisplay } = useCurrency()

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 text-gray-600 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors"
        title="Edit Expense"
      >
        <Pencil className="w-4 h-4" />
      </button>
    )
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-[#0f1117] border border-white/10 rounded-2xl shadow-2xl">
        <div className="flex justify-between items-center p-6 border-b border-white/10">
          <h3 className="text-lg font-bold text-white">Edit Expense</h3>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-500 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form
          action={async (formData) => {
            setPending(true)
            const rawAmount = parseFloat(formData.get('amount') as string)
            const baseAmount = convertToBase(rawAmount)
            formData.set('amount', baseAmount.toString())
            await updateExpense(expense.id, formData)
            setPending(false)
            setIsOpen(false)
          }}
          className="p-6 grid grid-cols-2 gap-4"
        >
          {/* Amount */}
          <div className="col-span-2 sm:col-span-1">
            <label className="block text-xs font-semibold mb-1.5 text-gray-400 uppercase tracking-wider">
              Amount ({symbol})
            </label>
            <input
              name="amount"
              type="number"
              step="0.01"
              min="0"
              required
              defaultValue={convertToDisplay(expense.amount).toFixed(2)}
              className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-white text-base focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>

          {/* Category */}
          <div className="col-span-2 sm:col-span-1">
            <label className="block text-xs font-semibold mb-1.5 text-gray-400 uppercase tracking-wider">
              Category
            </label>
            <select
              name="category"
              required
              defaultValue={expense.category}
              className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-white text-base appearance-none focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all cursor-pointer"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div className="col-span-2 sm:col-span-1">
            <label className="block text-xs font-semibold mb-1.5 text-gray-400 uppercase tracking-wider">
              Date
            </label>
            <input
              name="date"
              type="date"
              required
              defaultValue={expense.date}
              className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-white text-base focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>

          {/* Description */}
          <div className="col-span-2 sm:col-span-1">
            <label className="block text-xs font-semibold mb-1.5 text-gray-400 uppercase tracking-wider">
              Description
            </label>
            <input
              name="description"
              type="text"
              defaultValue={expense.description || ''}
              className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-white text-base focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              placeholder="Optional note..."
            />
          </div>

          {/* Actions */}
          <div className="col-span-2 flex justify-end gap-3 mt-2">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-5 py-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors text-sm font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={pending}
              className="bg-primary hover:bg-blue-600 disabled:opacity-60 text-white font-semibold py-2.5 px-6 rounded-xl transition-all shadow-lg shadow-primary/30 text-sm"
            >
              {pending ? 'Updating...' : 'Update Expense'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { deleteExpense } from './actions'
import { Trash2, Loader2 } from 'lucide-react'

export function DeleteButton({ id }: { id: string }) {
  const [pending, setPending] = useState(false)

  return (
    <button
      id={`delete-expense-${id}`}
      onClick={async () => {
        if (confirm('Delete this expense?')) {
          setPending(true)
          await deleteExpense(id)
          setPending(false)
        }
      }}
      disabled={pending}
      className="p-2 text-gray-600 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors disabled:opacity-40"
      title="Delete Expense"
    >
      {pending ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <Trash2 className="w-4 h-4" />
      )}
    </button>
  )
}

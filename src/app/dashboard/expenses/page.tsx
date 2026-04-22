import { createClient } from '@/utils/supabase/server'
import ExpenseForm from './ExpenseForm'
import ExpensesTable from './ExpensesTable'

export default async function ExpensesPage() {
  const supabase = await createClient()

  const { data: expenses } = await supabase
    .from('expenses')
    .select('*')
    .order('date', { ascending: false })

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Expenses</h1>
        <ExpenseForm />
      </div>

      <ExpensesTable expenses={expenses || []} />
    </div>
  )
}

import { createClient } from '@/utils/supabase/server'
import DashboardCharts from './DashboardCharts'
import BudgetCard from './BudgetCard'
import StatsCards from './StatsCards'
import RecentExpenses from './RecentExpenses'

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: expenses, error } = await supabase
    .from('expenses')
    .select('*')
    .order('date', { ascending: false })

  if (error) {
    console.error('Error fetching expenses:', error)
  }

  const validExpenses = expenses || []
  const totalSpent = validExpenses.reduce((acc, exp) => acc + Number(exp.amount), 0)

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold text-white">Overview</h1>

      <StatsCards expenses={validExpenses} totalSpent={totalSpent} />

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <BudgetCard totalSpent={totalSpent} />
          <DashboardCharts expenses={validExpenses} />
        </div>
        <div className="lg:col-span-1">
          <RecentExpenses expenses={validExpenses} />
        </div>
      </div>
    </div>
  )
}

import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { logout } from '@/app/login/actions'
import { PieChart, LogOut } from 'lucide-react'
import SidebarNav from './SidebarNav'
import CurrencySwitcher from './CurrencySwitcher'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const initials = (user.email ?? 'U')[0].toUpperCase()

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="w-64 bg-card border-r border-card-border flex flex-col fixed h-full z-10">
        {/* Logo */}
        <Link href="/dashboard" className="p-6 font-bold text-xl flex items-center gap-3 text-white hover:opacity-80 transition-opacity">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/30">
            <PieChart className="w-4 h-4 text-white" />
          </div>
          <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Tracker
          </span>
        </Link>

        {/* Nav */}
        <SidebarNav />

        {/* Bottom section */}
        <div className="p-4 border-t border-card-border space-y-2">
          {/* Currency switcher */}
          <CurrencySwitcher />

          {/* User info */}
          <div className="flex items-center gap-3 px-4 py-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-bold text-white shrink-0">
              {initials}
            </div>
            <span className="text-xs text-gray-500 truncate flex-1" title={user.email ?? ''}>
              {user.email}
            </span>
          </div>

          {/* Logout */}
          <form action={logout}>
            <button className="flex w-full items-center gap-3 px-4 py-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors text-left text-sm">
              <LogOut className="w-4 h-4" /> Log out
            </button>
          </form>
        </div>
      </aside>

      {/* Main content offset by sidebar width */}
      <main className="flex-1 overflow-y-auto ml-64">
        <div className="p-8 max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}

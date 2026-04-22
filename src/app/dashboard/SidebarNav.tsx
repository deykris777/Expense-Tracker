'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PieChart, List } from 'lucide-react'

const navItems = [
  { href: '/dashboard', label: 'Overview', icon: PieChart, exact: true },
  { href: '/dashboard/expenses', label: 'Expenses', icon: List, exact: false },
]

export default function SidebarNav() {
  const pathname = usePathname()

  return (
    <nav className="flex-1 px-4 flex flex-col gap-1 mt-4">
      {navItems.map(({ href, label, icon: Icon, exact }) => {
        const isActive = exact ? pathname === href : pathname.startsWith(href)
        return (
          <Link
            key={href}
            href={href}
            id={`nav-${label.toLowerCase()}`}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${
              isActive
                ? 'bg-primary/15 text-blue-400 border border-primary/20'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </Link>
        )
      })}
    </nav>
  )
}

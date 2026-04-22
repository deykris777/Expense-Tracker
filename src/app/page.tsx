import Link from 'next/link'
import { ArrowRight, PieChart, Shield, Zap } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between p-6 max-w-7xl mx-auto w-full">
        <div className="font-bold text-2xl tracking-tight flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <PieChart className="w-5 h-5 text-white" />
          </div>
          ExpenseTracker
        </div>
        <nav className="flex gap-4">
          <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors py-2 px-4">
            Log in
          </Link>
          <Link href="/login" className="text-sm font-medium bg-primary hover:bg-blue-600 text-white py-2 px-4 rounded-full transition-colors">
            Get Started
          </Link>
        </nav>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 text-center max-w-5xl mx-auto py-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium mb-8 text-accent">
          <Zap className="w-4 h-4" /> Now in public beta
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
          Master your money <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-accent">
            with intelligent tracking.
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
          The most beautiful and intuitive way to track your expenses, visualize your spending habits, and take control of your financial future.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 mb-24">
          <Link href="/login" className="flex items-center justify-center gap-2 bg-primary hover:bg-blue-600 text-white font-medium py-3 px-8 rounded-full transition-all text-lg shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)]">
            Start Tracking for Free <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 text-left">
          <div className="p-6 rounded-2xl bg-card border border-card-border backdrop-blur-sm">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4 text-primary">
              <PieChart className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-white">Visual Analytics</h3>
            <p className="text-gray-400">Beautiful charts that help you understand exactly where your money is going every month.</p>
          </div>
          
          <div className="p-6 rounded-2xl bg-card border border-card-border backdrop-blur-sm">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-4 text-accent">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-white">Secure & Private</h3>
            <p className="text-gray-400">Bank-level security using Supabase Row Level Security ensures your data is only visible to you.</p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-card-border backdrop-blur-sm">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4 text-purple-400">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-white">Lightning Fast</h3>
            <p className="text-gray-400">Built on Next.js 15 for an incredibly snappy experience, from adding expenses to exporting CSVs.</p>
          </div>
        </div>
      </main>

      <footer className="border-t border-card-border py-8 text-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} Expense Tracker. All rights reserved.</p>
      </footer>
    </div>
  )
}

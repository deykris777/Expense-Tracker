'use client'

import { CURRENCIES, useCurrency } from '@/context/CurrencyContext'
import { DollarSign } from 'lucide-react'
import { useState } from 'react'

export default function CurrencySwitcher() {
  const { currency, setCurrency } = useCurrency()
  const [open, setOpen] = useState(false)
  const current = CURRENCIES.find((c) => c.code === currency)!

  return (
    <div className="relative px-4 mb-2">
      <button
        id="currency-switcher-btn"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-3 px-4 py-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors text-left"
      >
        <DollarSign className="w-5 h-5" />
        <span className="flex-1 text-sm">
          {current.symbol} {current.code}
        </span>
        <span className="text-xs text-gray-500">▼</span>
      </button>

      {open && (
        <div className="absolute left-4 right-4 bottom-full mb-1 bg-[#1e293b] border border-white/10 rounded-xl shadow-xl overflow-hidden z-50">
          {CURRENCIES.map((c) => (
            <button
              key={c.code}
              id={`currency-option-${c.code}`}
              onClick={() => {
                setCurrency(c.code)
                setOpen(false)
              }}
              className={`flex w-full items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-white/5 ${
                currency === c.code ? 'text-blue-400 bg-blue-500/10' : 'text-gray-300'
              }`}
            >
              <span className="w-6 text-center font-bold">{c.symbol}</span>
              <div className="text-left">
                <div className="font-medium">{c.code}</div>
                <div className="text-xs text-gray-500">{c.label}</div>
              </div>
              {currency === c.code && (
                <span className="ml-auto text-blue-400">✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

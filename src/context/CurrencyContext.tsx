'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type Currency = 'USD' | 'INR' | 'EUR' | 'GBP'

export const CURRENCIES: { code: Currency; symbol: string; label: string; locale: string }[] = [
  { code: 'USD', symbol: '$', label: 'US Dollar', locale: 'en-US' },
  { code: 'INR', symbol: '₹', label: 'Indian Rupee', locale: 'en-IN' },
  { code: 'EUR', symbol: '€', label: 'Euro', locale: 'de-DE' },
  { code: 'GBP', symbol: '£', label: 'British Pound', locale: 'en-GB' },
]

type CurrencyContextType = {
  currency: Currency
  setCurrency: (c: Currency) => void
  symbol: string
  formatAmount: (amount: number) => string
  convertToBase: (amount: number) => number
  convertToDisplay: (amount: number) => number
  isLoading: boolean
}

const CurrencyContext = createContext<CurrencyContextType>({
  currency: 'USD',
  setCurrency: () => {},
  symbol: '$',
  formatAmount: (n) => `$${n.toFixed(2)}`,
  convertToBase: (n) => n,
  convertToDisplay: (n) => n,
  isLoading: false,
})

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>('USD')
  const [rates, setRates] = useState<Record<string, number>>({ USD: 1 })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('expense-currency') as Currency | null
    if (saved && CURRENCIES.find((c) => c.code === saved)) {
      setCurrencyState(saved)
    }

    // Fetch latest rates (USD as base)
    const fetchRates = async () => {
      try {
        const res = await fetch('https://open.er-api.com/v6/latest/USD')
        const data = await res.json()
        if (data.rates) {
          setRates(data.rates)
        }
      } catch (error) {
        console.error('Failed to fetch rates:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchRates()
  }, [])

  const setCurrency = (c: Currency) => {
    setCurrencyState(c)
    localStorage.setItem('expense-currency', c)
  }

  const currencyObj = CURRENCIES.find((c) => c.code === currency)!

  const formatAmount = (amountInUSD: number) => {
    const rate = rates[currency] || 1
    let convertedAmount = amountInUSD * rate

    // Currency-relative snapping threshold
    // INR: 0.5, Others: 0.05
    const threshold = currency === 'INR' ? 0.5 : 0.05

    if (Math.abs(convertedAmount - Math.round(convertedAmount)) < threshold) {
      convertedAmount = Math.round(convertedAmount)
    }
    
    return new Intl.NumberFormat(currencyObj.locale, {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
    }).format(convertedAmount)
  }

  const convertToBase = (amountInCurrentCurrency: number) => {
    const rate = rates[currency] || 1
    return amountInCurrentCurrency / rate
  }

  const convertToDisplay = (amountInUSD: number) => {
    const rate = rates[currency] || 1
    const convertedAmount = amountInUSD * rate
    
    // Currency-relative snapping
    const threshold = currency === 'INR' ? 0.5 : 0.05

    if (Math.abs(convertedAmount - Math.round(convertedAmount)) < threshold) {
      return Math.round(convertedAmount)
    }
    
    return convertedAmount
  }

  return (
    <CurrencyContext.Provider value={{ 
      currency, 
      setCurrency, 
      symbol: currencyObj.symbol, 
      formatAmount, 
      convertToBase,
      convertToDisplay,
      isLoading 
    }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export const useCurrency = () => useContext(CurrencyContext)

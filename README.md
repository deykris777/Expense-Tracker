# 💸 Expense Tracker SaaS

A modern, real-time Expense Tracking SaaS built with Next.js 15, Supabase, and Recharts. Track your spending, manage budgets, and visualize your finances with multi-currency support.

## 🚀 Live Demo
**[https://expense-tracker7-one.vercel.app/](https://expense-tracker7-one.vercel.app/)**

## ✨ Features
- **Real-Time Multi-Currency Support**: Convert all your financial data into your preferred currency (USD, EUR, GBP, INR, etc.) instantly using live exchange rates.
- **Interactive Dashboard**: Visualize your spending patterns with dynamic Recharts (Area and Pie charts).
- **Budget Tracking**: Set monthly budgets and track your progress with visual indicators.
- **Secure Authentication**: Built-in user authentication via Supabase Auth.
- **Glassmorphic UI**: Sleek, modern, and responsive design using Tailwind CSS.
- **Expense Management**: Full CRUD operations for logging, editing, and deleting expenses.
- **CSV Export**: Export your financial reports for external analysis.

## 🛠️ Tech Stack
- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Database & Auth**: [Supabase](https://supabase.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **State Management**: React Context API
- **Deployment**: [Vercel](https://vercel.com/)

## 🚦 Getting Started

### Prerequisites
- Node.js 18.x or later
- A Supabase account

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/deykris777/Expense-Tracker.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Create a `.env.local` file in the root directory and add:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```

## 📄 License
This project is licensed under the MIT License.

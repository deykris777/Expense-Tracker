import { login, signup } from './actions'

export default async function LoginPage(props: {
  searchParams: Promise<{ error?: string }>
}) {
  const searchParams = await props.searchParams
  
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md bg-card backdrop-blur-xl border border-card-border rounded-2xl p-8 shadow-2xl">
        <h1 className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
          Expense Tracker
        </h1>
        
        {searchParams?.error && (
          <div className="mb-6 p-4 text-sm text-red-400 bg-red-950/50 rounded-lg border border-red-900/50">
            {searchParams.error}
          </div>
        )}

        <form className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-medium mb-1.5 text-gray-300" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 bg-black/40 border border-card-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-white placeholder-gray-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5 text-gray-300" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="w-full px-4 py-2.5 bg-black/40 border border-card-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-white"
            />
          </div>
          
          <div className="flex gap-4 mt-2">
            <button
              formAction={login}
              className="flex-1 bg-primary hover:bg-blue-600 text-white font-medium py-2.5 px-4 rounded-lg transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:shadow-[0_0_25px_rgba(59,130,246,0.5)]"
            >
              Log in
            </button>
            <button
              formAction={signup}
              className="flex-1 bg-white/5 hover:bg-white/10 text-white font-medium py-2.5 px-4 rounded-lg transition-all border border-white/10"
            >
              Sign up
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

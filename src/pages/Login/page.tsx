import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<'seeker' | 'employer'>('seeker')
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [emailErr, setEmailErr] = useState(false)
  const [passErr,  setPassErr]  = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    let valid = true
    if (!email || !/\S+@\S+\.\S+/.test(email)) { setEmailErr(true);  valid = false } else setEmailErr(false)
    if (!password)                               { setPassErr(true);   valid = false } else setPassErr(false)
    if (valid) navigate('/dashboard')
  }

  /* Shared input style — matches original form inputs */
  const inputCls =
    'w-full mt-1 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 ' +
    'bg-white dark:bg-gray-700 text-gray-800 dark:text-white text-sm ' +
    'outline-none focus:ring-2 focus:ring-blue-500 transition-colors'

  return (
    /* auth-page equivalent: centered, full-height, same page bg */
    <main className="flex-1 flex items-center justify-center py-12 px-4">
      {/* form-container equivalent: bg-slate-200 card */}
      <div className="w-full max-w-md bg-slate-200 dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">

        {/* auth-header */}
        <div className="text-center mb-6">
          <span className="text-5xl block mb-2">💼</span>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-1">Welcome Back</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Login to your HireHub account</p>
        </div>

        {/* role-tabs */}
        <div className="flex rounded-xl overflow-hidden border border-gray-300 dark:border-gray-600 mb-6">
          {(['seeker', 'employer'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2.5 text-sm font-semibold transition-colors cursor-pointer border-0
                ${activeTab === tab
                  ? 'bg-blue-900 dark:bg-blue-600 text-white'
                  : 'bg-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-700'
                }`}
            >
              {tab === 'seeker' ? 'Job Seeker' : 'Employer'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <div>
            <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Email Address
            </label>
            <input
              type="email" id="email"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className={inputCls}
            />
            {emailErr && <span className="block text-red-500 text-xs mt-1">Please enter a valid email.</span>}
          </div>

          <div>
            <label htmlFor="password" className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Password
            </label>
            <input
              type="password" id="password"
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className={inputCls}
            />
            {passErr && <span className="block text-red-500 text-xs mt-1">Password is required.</span>}
          </div>

          {/* form-row */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-600 dark:text-gray-400 cursor-pointer select-none">
              <input type="checkbox" className="accent-blue-900 rounded" />
              Remember me
            </label>
            <Link to="#" className="text-blue-700 dark:text-blue-400 hover:underline">Forgot password?</Link>
          </div>

          {/* lg-button */}
          <button
            type="submit"
            className="w-full py-3 bg-blue-900 dark:bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-950 dark:hover:bg-blue-700 transition-colors cursor-pointer border-0"
          >
            Login
          </button>
        </form>

        {/* divider */}
        <div className="flex items-center gap-3 my-5">
          <hr className="flex-1 border-gray-300 dark:border-gray-600" />
          <span className="text-xs text-gray-400 dark:text-gray-500">OR</span>
          <hr className="flex-1 border-gray-300 dark:border-gray-600" />
        </div>

        {/* social-login — border-button style */}
        <div className="flex flex-col gap-3">
          <button className="w-full py-2.5 border-2 border-gray-300 dark:border-gray-600 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors cursor-pointer bg-transparent">
            🔵 Continue with Google
          </button>
          <button className="w-full py-2.5 border-2 border-gray-300 dark:border-gray-600 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors cursor-pointer bg-transparent">
            🔗 Continue with LinkedIn
          </button>
        </div>

        {/* auth-switch */}
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          Don't have an account?{' '}
          <Link to="/signup" className="text-blue-700 dark:text-blue-400 font-semibold hover:underline">
            Sign up free
          </Link>
        </p>
      </div>
    </main>
  )
}

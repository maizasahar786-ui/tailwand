import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Signup() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<'seeker' | 'employer'>('seeker')
  const [form, setForm] = useState({ fname: '', lname: '', email: '', phone: '', password: '', confirm: '' })
  const [terms, setTerms]   = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  function update(field: string, value: string) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs: Record<string, string> = {}
    if (!form.fname.trim())                       errs.fname    = 'First name is required.'
    if (!form.lname.trim())                       errs.lname    = 'Last name is required.'
    if (!/\S+@\S+\.\S+/.test(form.email))         errs.email    = 'Enter a valid email address.'
    if (form.password.length < 8)                 errs.password = 'Password must be at least 8 characters.'
    if (form.confirm !== form.password)           errs.confirm  = 'Passwords do not match.'
    if (!terms)                                   errs.terms    = 'You must accept the terms.'
    setErrors(errs)
    if (Object.keys(errs).length === 0) navigate('/dashboard')
  }

  const inputCls =
    'w-full mt-1 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 ' +
    'bg-white dark:bg-gray-700 text-gray-800 dark:text-white text-sm ' +
    'outline-none focus:ring-2 focus:ring-blue-500 transition-colors'
  const labelCls = 'text-sm font-medium text-gray-700 dark:text-gray-300'

  return (
    <main className="flex-1 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-lg bg-slate-200 dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">

        {/* auth-header */}
        <div className="text-center mb-6">
          <span className="text-5xl block mb-2">🚀</span>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-1">Create Your Account</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Join thousands of professionals on HireHub</p>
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

          {/* form-two-col */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="fname" className={labelCls}>First Name</label>
              <input type="text" id="fname" placeholder="John" value={form.fname} onChange={e => update('fname', e.target.value)} className={inputCls} />
              {errors.fname && <span className="block text-red-500 text-xs mt-1">{errors.fname}</span>}
            </div>
            <div>
              <label htmlFor="lname" className={labelCls}>Last Name</label>
              <input type="text" id="lname" placeholder="Doe" value={form.lname} onChange={e => update('lname', e.target.value)} className={inputCls} />
              {errors.lname && <span className="block text-red-500 text-xs mt-1">{errors.lname}</span>}
            </div>
          </div>

          <div>
            <label htmlFor="email" className={labelCls}>Email Address</label>
            <input type="email" id="email" placeholder="you@example.com" value={form.email} onChange={e => update('email', e.target.value)} className={inputCls} />
            {errors.email && <span className="block text-red-500 text-xs mt-1">{errors.email}</span>}
          </div>

          <div>
            <label htmlFor="phone" className={labelCls}>Phone Number</label>
            <input type="tel" id="phone" placeholder="+1 (555) 000-0000" value={form.phone} onChange={e => update('phone', e.target.value)} className={inputCls} />
          </div>

          <div>
            <label htmlFor="password" className={labelCls}>Password</label>
            <input type="password" id="password" placeholder="Min. 8 characters" value={form.password} onChange={e => update('password', e.target.value)} className={inputCls} />
            {errors.password && <span className="block text-red-500 text-xs mt-1">{errors.password}</span>}
          </div>

          <div>
            <label htmlFor="confirm" className={labelCls}>Confirm Password</label>
            <input type="password" id="confirm" placeholder="Repeat your password" value={form.confirm} onChange={e => update('confirm', e.target.value)} className={inputCls} />
            {errors.confirm && <span className="block text-red-500 text-xs mt-1">{errors.confirm}</span>}
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 cursor-pointer select-none">
              <input type="checkbox" className="accent-blue-900 rounded" checked={terms} onChange={e => setTerms(e.target.checked)} />
              I agree to the{' '}
              <Link to="#" className="text-blue-700 dark:text-blue-400 hover:underline">Terms &amp; Conditions</Link>
            </label>
            {errors.terms && <span className="block text-red-500 text-xs mt-1">{errors.terms}</span>}
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-900 dark:bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-950 dark:hover:bg-blue-700 transition-colors cursor-pointer border-0"
          >
            Create Account
          </button>
        </form>

        {/* divider */}
        <div className="flex items-center gap-3 my-5">
          <hr className="flex-1 border-gray-300 dark:border-gray-600" />
          <span className="text-xs text-gray-400 dark:text-gray-500">OR</span>
          <hr className="flex-1 border-gray-300 dark:border-gray-600" />
        </div>

        <div className="flex flex-col gap-3">
          <button className="w-full py-2.5 border-2 border-gray-300 dark:border-gray-600 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors cursor-pointer bg-transparent">
            🔵 Sign up with Google
          </button>
          <button className="w-full py-2.5 border-2 border-gray-300 dark:border-gray-600 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors cursor-pointer bg-transparent">
            🔗 Sign up with LinkedIn
          </button>
        </div>

        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-700 dark:text-blue-400 font-semibold hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </main>
  )
}

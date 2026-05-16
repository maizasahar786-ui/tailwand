import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function Register() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [activeTab, setActiveTab] = useState<'seeker' | 'employer'>('seeker')
  const [form, setForm] = useState({
    fname: '', lname: '', email: '', phone: '', password: '', confirm: '',
  })
  const [terms, setTerms] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  function update(field: string, value: string) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs: Record<string, string> = {}
    if (!form.fname.trim()) errs.fname = 'First name is required.'
    if (!form.lname.trim()) errs.lname = 'Last name is required.'
    if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email address.'
    if (form.password.length < 8) errs.password = 'Password must be at least 8 characters.'
    if (form.confirm !== form.password) errs.confirm = 'Passwords do not match.'
    if (!terms) errs.terms = 'You must accept the terms.'
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      const fullName = `${form.fname} ${form.lname}`
      login({
        name: fullName,
        email: form.email,
        phone: form.phone || '+1 (555) 000-0000',
        role: activeTab === 'seeker' ? 'Job Seeker' : 'Employer',
        location: 'San Francisco, CA',
        bio: 'New member of the HireHub community.',
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=1e3a5f&color=fff&size=128`,
        joinedDate: 'May 2025',
        skills: ['Communication', 'Teamwork', 'Problem Solving'],
      })
      navigate('/profile')
    }
  }

  const inputCls = "w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white text-sm outline-none focus:ring-2 focus:ring-blue-500 transition"
  const labelCls = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"

  return (
    <main className="min-h-screen flex items-center justify-center py-12 px-4 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="w-full max-w-lg bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">

        {/* Header */}
        <div className="text-center mb-6">
          <span className="text-4xl">🚀</span>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mt-2">Create Your Account</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Join thousands of professionals on HireHub</p>
        </div>

        {/* Role Tabs */}
        <div className="flex rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 mb-6">
          {(['seeker', 'employer'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2.5 text-sm font-semibold transition-colors cursor-pointer
                ${activeTab === tab
                  ? 'bg-blue-900 dark:bg-blue-600 text-white'
                  : 'bg-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
            >
              {tab === 'seeker' ? 'Job Seeker' : 'Employer'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>First Name</label>
              <input type="text" placeholder="John" value={form.fname} onChange={e => update('fname', e.target.value)} className={inputCls} />
              {errors.fname && <p className="text-red-500 text-xs mt-1">{errors.fname}</p>}
            </div>
            <div>
              <label className={labelCls}>Last Name</label>
              <input type="text" placeholder="Doe" value={form.lname} onChange={e => update('lname', e.target.value)} className={inputCls} />
              {errors.lname && <p className="text-red-500 text-xs mt-1">{errors.lname}</p>}
            </div>
          </div>

          <div>
            <label className={labelCls}>Email Address</label>
            <input type="email" placeholder="you@example.com" value={form.email} onChange={e => update('email', e.target.value)} className={inputCls} />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className={labelCls}>Phone Number</label>
            <input type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={e => update('phone', e.target.value)} className={inputCls} />
          </div>

          <div>
            <label className={labelCls}>Password</label>
            <input type="password" placeholder="Min. 8 characters" value={form.password} onChange={e => update('password', e.target.value)} className={inputCls} />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>

          <div>
            <label className={labelCls}>Confirm Password</label>
            <input type="password" placeholder="Repeat your password" value={form.confirm} onChange={e => update('confirm', e.target.value)} className={inputCls} />
            {errors.confirm && <p className="text-red-500 text-xs mt-1">{errors.confirm}</p>}
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 cursor-pointer">
              <input type="checkbox" checked={terms} onChange={e => setTerms(e.target.checked)} className="rounded" />
              I agree to the{' '}
              <Link to="#" className="text-blue-700 dark:text-blue-400 hover:underline">Terms &amp; Conditions</Link>
            </label>
            {errors.terms && <p className="text-red-500 text-xs mt-1">{errors.terms}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-900 dark:bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-950 dark:hover:bg-blue-700 transition-colors cursor-pointer mt-1"
          >
            Create Account
          </button>
        </form>

        <div className="flex items-center gap-3 my-5">
          <hr className="flex-1 border-gray-200 dark:border-gray-700" />
          <span className="text-xs text-gray-400">OR</span>
          <hr className="flex-1 border-gray-200 dark:border-gray-700" />
        </div>

        <div className="flex flex-col gap-3">
          <button className="w-full py-2.5 border border-gray-300 dark:border-gray-600 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer">
            🔵 Sign up with Google
          </button>
          <button className="w-full py-2.5 border border-gray-300 dark:border-gray-600 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer">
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

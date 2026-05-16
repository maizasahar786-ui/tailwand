import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    /* Original: bg-slate-800 text-slate-300 pt-12 pb-6 px-8 mt-auto */
    <footer className="bg-slate-800 dark:bg-gray-950 text-slate-300 pt-12 pb-6 px-8 mt-auto transition-colors duration-300">
      <div className="flex flex-wrap justify-between gap-8 max-w-6xl mx-auto mb-8">

        {/* Brand */}
        <div className="flex flex-col gap-2.5 min-w-[150px]">
          <h4 className="text-slate-100 text-lg font-bold mb-0">💼 HireHub</h4>
          <p className="text-xs text-slate-500 m-0">
            Connecting talented professionals with top companies since 2024.
          </p>
        </div>

        {/* Job Seekers */}
        <div className="flex flex-col gap-2.5 min-w-[150px]">
          <h3 className="text-slate-100 text-sm font-semibold mb-1">Job Seekers</h3>
          <Link to="/dashboard" className="text-slate-400 text-sm no-underline hover:text-amber-400 transition-colors">Dashboard</Link>
          <Link to="/login"     className="text-slate-400 text-sm no-underline hover:text-amber-400 transition-colors">My Profile</Link>
        </div>

        {/* Employers */}
        <div className="flex flex-col gap-2.5 min-w-[150px]">
          <h3 className="text-slate-100 text-sm font-semibold mb-1">Employers</h3>
          <Link to="/services" className="text-slate-400 text-sm no-underline hover:text-amber-400 transition-colors">Our Services</Link>
          <Link to="/contact"  className="text-slate-400 text-sm no-underline hover:text-amber-400 transition-colors">Contact Sales</Link>
        </div>

        {/* Company */}
        <div className="flex flex-col gap-2.5 min-w-[150px]">
          <h3 className="text-slate-100 text-sm font-semibold mb-1">Company</h3>
          <Link to="/services" className="text-slate-400 text-sm no-underline hover:text-amber-400 transition-colors">About Us</Link>
          <Link to="/contact"  className="text-slate-400 text-sm no-underline hover:text-amber-400 transition-colors">Contact</Link>
          <Link to="#"         className="text-slate-400 text-sm no-underline hover:text-amber-400 transition-colors">Privacy Policy</Link>
        </div>
      </div>

      <p className="text-xs text-slate-500 text-center border-t border-slate-700 pt-5 max-w-6xl mx-auto m-0">
        &copy; 2025 HireHub. All rights reserved.
      </p>
    </footer>
  )
}

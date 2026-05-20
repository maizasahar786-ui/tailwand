import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useTheme } from '../../context/ThemeContext'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  const navLinks = [
    { to: '/',          label: 'Home',      end: true  },
    { to: '/services',  label: 'Services',  end: false },
    { to: '/about',     label: 'About',     end: false },
    { to: '/reviews',   label: 'Reviews',   end: false },
    { to: '/contact',   label: 'Contact',   end: false },
    { to: '/dashboard', label: 'Dashboard', end: false },
    { to: '/profile',   label: 'Profile',   end: false },
  ]

  return (
    <nav className="flex items-center justify-between px-8 h-16 bg-slate-200 dark:bg-gray-800 shadow-sm sticky top-0 z-50 transition-colors duration-300">

      {/* Logo */}
      <Link
        to="/"
        className="text-xl font-bold text-blue-900 dark:text-blue-400 tracking-tight no-underline hover:text-blue-950 dark:hover:text-blue-300 transition-colors flex-shrink-0"
      >
        💼 HireHub
      </Link>

      {/* Right side: cart icon + hamburger (mobile) */}
      <div className="flex items-center gap-2 md:hidden">
        {/* Cart icon — always visible on mobile */}
        <Link to="/cart" className="relative p-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors">
          <span className="text-xl">🔖</span>
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-blue-900 dark:bg-blue-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            5
          </span>
        </Link>
        {/* Hamburger */}
        <button
          className="flex flex-col gap-1.5 bg-transparent border-0 shadow-none p-1.5 cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className="block w-6 h-0.5 bg-gray-800 dark:bg-gray-200 rounded transition-all" />
          <span className="block w-6 h-0.5 bg-gray-800 dark:bg-gray-200 rounded transition-all" />
          <span className="block w-6 h-0.5 bg-gray-800 dark:bg-gray-200 rounded transition-all" />
        </button>
      </div>

      {/* Nav links */}
      <ul
        className={`
          md:flex md:items-center md:gap-1 md:static md:bg-transparent md:dark:bg-transparent md:shadow-none md:p-0
          ${open ? 'flex' : 'hidden'}
          flex-col absolute top-16 left-0 right-0
          bg-slate-200 dark:bg-gray-800
          shadow-md px-5 pb-5 pt-3 gap-1 md:flex-row
          transition-colors duration-300
        `}
      >
        {navLinks.map(({ to, label, end }) => (
          <li key={to} className="md:w-auto w-full">
            <NavLink
              to={to}
              end={end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-sm font-medium px-3 py-1.5 rounded-md no-underline transition-colors block
                 ${isActive
                   ? 'text-blue-900 dark:text-blue-400 font-semibold'
                   : 'text-gray-600 dark:text-gray-300 hover:text-blue-900 dark:hover:text-blue-400 hover:bg-gray-300 dark:hover:bg-gray-700'
                 }`
              }
            >
              {label}
            </NavLink>
          </li>
        ))}

        {/* Dark / Light toggle */}
        <li className="md:w-auto w-full">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="w-full md:w-auto px-3 py-1.5 rounded-md text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors cursor-pointer bg-transparent border-0 block"
          >
            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>
        </li>

        {/* Cart icon — desktop only (in nav list) */}
        <li className="md:w-auto w-full hidden md:block">
          <Link
            to="/cart"
            onClick={() => setOpen(false)}
            className="relative inline-flex items-center justify-center px-3 py-1.5 rounded-md no-underline transition-colors text-gray-600 dark:text-gray-300 hover:text-blue-900 dark:hover:text-blue-400 hover:bg-gray-300 dark:hover:bg-gray-700"
          >
            <span className="text-lg">🔖</span>
            <span className="ml-1 text-sm font-medium">Cart</span>
            <span className="ml-1.5 w-5 h-5 bg-blue-900 dark:bg-blue-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              5
            </span>
          </Link>
        </li>

        {/* Login */}
        <li className="md:w-auto w-full">
          <Link to="/login" onClick={() => setOpen(false)}>
            <button className="w-full md:w-auto px-4 py-1.5 text-sm font-semibold bg-transparent border-2 border-blue-900 dark:border-blue-400 text-blue-900 dark:text-blue-400 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors cursor-pointer">
              Login
            </button>
          </Link>
        </li>

        {/* Sign Up */}
        <li className="md:w-auto w-full">
          <Link to="/signup" onClick={() => setOpen(false)}>
            <button className="w-full md:w-auto px-4 py-1.5 text-sm font-semibold bg-blue-900 dark:bg-blue-600 text-white border-2 border-transparent rounded-lg hover:bg-blue-950 dark:hover:bg-blue-700 transition-colors cursor-pointer">
              Sign Up
            </button>
          </Link>
        </li>
      </ul>
    </nav>
  )
}

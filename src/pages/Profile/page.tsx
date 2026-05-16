import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function Profile() {
  const { user } = useAuth()

  if (!user) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center py-16 px-4 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <div className="text-center max-w-md">
          <span className="text-6xl">🔒</span>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mt-4 mb-2">
            You're not logged in
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Please log in or register to view your profile.
          </p>
          <div className="flex gap-3 justify-center">
            <Link to="/login">
              <button className="px-6 py-2.5 bg-blue-900 dark:bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-950 dark:hover:bg-blue-700 transition-colors cursor-pointer">
                Login
              </button>
            </Link>
            <Link to="/register">
              <button className="px-6 py-2.5 border-2 border-blue-900 dark:border-blue-400 text-blue-900 dark:text-blue-400 font-semibold rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors cursor-pointer">
                Register
              </button>
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen py-10 px-4 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-4xl mx-auto flex flex-col gap-6">

        {/* Profile Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          {/* Cover */}
          <div className="h-32 bg-gradient-to-r from-blue-900 to-blue-700 dark:from-blue-800 dark:to-blue-600" />

          <div className="px-6 pb-6">
            {/* Avatar + Name */}
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 -mt-12 mb-4">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-24 h-24 rounded-full border-4 border-white dark:border-gray-800 shadow-md object-cover"
              />
              <div className="flex gap-2">
                <Link to="/dashboard">
                  <button className="px-4 py-2 text-sm font-semibold bg-blue-900 dark:bg-blue-600 text-white rounded-xl hover:bg-blue-950 dark:hover:bg-blue-700 transition-colors cursor-pointer">
                    Dashboard
                  </button>
                </Link>
                <button className="px-4 py-2 text-sm font-semibold border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer">
                  Edit Profile
                </button>
              </div>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{user.name}</h1>
            <p className="text-blue-700 dark:text-blue-400 font-medium text-sm mt-0.5">{user.role}</p>
            <p className="text-gray-600 dark:text-gray-400 text-sm mt-2 max-w-xl">{user.bio}</p>

            <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500 dark:text-gray-400">
              <span className="flex items-center gap-1.5">📧 {user.email}</span>
              <span className="flex items-center gap-1.5">📞 {user.phone}</span>
              <span className="flex items-center gap-1.5">📍 {user.location}</span>
              <span className="flex items-center gap-1.5">📅 Joined {user.joinedDate}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Account Details */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-base font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              👤 Account Details
            </h2>
            <div className="flex flex-col gap-3">
              {[
                { label: 'Full Name',   value: user.name },
                { label: 'Email',       value: user.email },
                { label: 'Phone',       value: user.phone },
                { label: 'Location',    value: user.location },
                { label: 'Account Type', value: user.role },
                { label: 'Member Since', value: user.joinedDate },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{label}</span>
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-base font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              🛠️ Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {user.skills.map(skill => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                >
                  {skill}
                </span>
              ))}
            </div>

            <h2 className="text-base font-semibold text-gray-800 dark:text-white mt-6 mb-4 flex items-center gap-2">
              📊 Activity Summary
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: '📄', value: '12', label: 'Applications' },
                { icon: '👁️', value: '48', label: 'Profile Views' },
                { icon: '🔖', value: '7',  label: 'Saved Jobs' },
                { icon: '✅', value: '3',  label: 'Interviews' },
              ].map((s, i) => (
                <div
                  key={i}
                  className="bg-gray-50 dark:bg-gray-700 rounded-xl p-3 text-center"
                >
                  <span className="text-xl">{s.icon}</span>
                  <p className="text-lg font-bold text-blue-900 dark:text-blue-400 m-0">{s.value}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 m-0">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Applications */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-base font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            📋 Recent Applications
          </h2>
          <div className="flex flex-col gap-3">
            {[
              { title: 'Senior Frontend Engineer', company: 'Google', status: 'Under Review', cls: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200' },
              { title: 'Backend Engineer',         company: 'Stripe', status: 'Interview',    cls: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
              { title: 'Product Designer',         company: 'Figma',  status: 'Applied',      cls: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' },
            ].map((app, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-700 last:border-0"
              >
                <div>
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200 m-0">{app.title}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 m-0">{app.company}</p>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${app.cls}`}>
                  {app.status}
                </span>
              </div>
            ))}
          </div>
          <Link to="/dashboard">
            <button className="mt-4 text-sm text-blue-700 dark:text-blue-400 font-medium hover:underline cursor-pointer bg-transparent border-0 p-0">
              View all applications →
            </button>
          </Link>
        </div>

      </div>
    </main>
  )
}

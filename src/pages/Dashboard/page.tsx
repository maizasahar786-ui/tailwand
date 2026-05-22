import { NavLink, Link } from 'react-router-dom'

const applications = [
  { title: 'Senior Frontend Engineer', company: 'Google',  date: 'May 1, 2025',  status: 'Under Review',  badgeCls: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200' },
  { title: 'Backend Engineer',         company: 'Stripe',  date: 'Apr 28, 2025', status: 'Interview',      badgeCls: 'bg-green-100 text-green-800 dark:bg-green-900/60 dark:text-green-200' },
  { title: 'Product Designer',         company: 'Figma',   date: 'Apr 22, 2025', status: 'Rejected',       badgeCls: 'bg-red-100   text-red-800   dark:bg-red-900/60   dark:text-red-200'   },
  { title: 'Data Scientist',           company: 'Meta',    date: 'Apr 18, 2025', status: 'Applied',        badgeCls: 'bg-blue-100  text-blue-800  dark:bg-blue-900/60  dark:text-blue-200'  },
  { title: 'DevOps Engineer',          company: 'Amazon',  date: 'Apr 10, 2025', status: 'Offer Received', badgeCls: 'bg-green-100 text-green-800 dark:bg-green-900/60 dark:text-green-200' },
]

const savedJobs = [
  { title: 'iOS Developer',   company: 'Apple',     location: 'Cupertino, CA' },
  { title: 'Cloud Architect', company: 'Microsoft', location: 'Redmond, WA'   },
  { title: 'ML Engineer',     company: 'OpenAI',    location: 'Remote'         },
]

export default function Dashboard() {
  return (
    <>
      {/* Hero Banner */}
      <section
        className="flex flex-col items-center justify-center text-center py-16 px-6 text-white relative"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&auto=format&fit=crop&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-blue-950/75" />
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">👋 Welcome back, John Doe</h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Track your applications, browse new jobs, and manage your career — all in one place.
          </p>
        </div>
      </section>

      {/* page-content equivalent: py-9 px-6 max-w-6xl */}
      <main className="flex-1 py-9 px-6 max-w-6xl w-full mx-auto">

      {/* dashboard-wrapper: sidebar + main */}
      <div className="flex flex-col lg:flex-row gap-6">

        {/* sidebar */}
        <aside className="lg:w-52 flex-shrink-0">
          <div className="bg-slate-200 dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-2 flex flex-col gap-0.5">
            {[
              { to: '/dashboard', label: '📊 Dashboard'   },
              { to: '/login',     label: '👤 My Profile'  },
              { to: '/services',  label: '🔍 Browse Jobs' },
              { to: '/contact',   label: '📞 Support'     },
              { to: '/login',     label: '🚪 Logout'      },
            ].map(({ to, label }) => (
              <NavLink
                key={label}
                to={to}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-xl text-sm font-medium no-underline transition-colors
                   ${isActive
                     ? 'bg-blue-900 dark:bg-blue-600 text-white font-semibold'
                     : 'text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700 hover:text-blue-900 dark:hover:text-blue-400'
                   }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
        </aside>

        {/* dashboard-main */}
        <div className="flex-1 flex flex-col gap-6">

          {/* stat-cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: '📄', value: '12', label: 'Applications Sent' },
              { icon: '👁️', value: '48', label: 'Profile Views'     },
              { icon: '🔖', value: '7',  label: 'Saved Jobs'        },
              { icon: '✅', value: '3',  label: 'Interviews'        },
            ].map((s, i) => (
              /* stat-card */
              <div
                key={i}
                className="flex flex-col items-center text-center bg-slate-200 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="text-3xl mb-2">{s.icon}</span>
                <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-400 m-0">{s.value}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 m-0">{s.label}</p>
              </div>
            ))}
          </div>

          {/* dashboard-panel: Recent Applications */}
          <div className="bg-slate-200 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm overflow-hidden">
            {/* section-header inside panel */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-800 dark:text-white m-0">Recent Applications</h3>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                12 Total
              </span>
            </div>
            {/* table-container */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-200 dark:bg-gray-700/50">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Job Title</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Company</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide hidden md:table-cell">Applied On</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Status</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {applications.map((app, i) => (
                    <tr key={i} className="hover:bg-gray-200 dark:hover:bg-gray-700/30 transition-colors">
                      <td className="px-5 py-3 font-medium text-gray-800 dark:text-gray-200">{app.title}</td>
                      <td className="px-5 py-3 text-gray-600 dark:text-gray-400">{app.company}</td>
                      <td className="px-5 py-3 text-gray-500 dark:text-gray-400 hidden md:table-cell">{app.date}</td>
                      <td className="px-5 py-3">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${app.badgeCls}`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        {/* tiny-button */}
                        <button className="px-3 py-1 text-xs font-semibold bg-blue-900 dark:bg-blue-600 text-white rounded-lg hover:bg-blue-950 dark:hover:bg-blue-700 transition-colors cursor-pointer">
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* dashboard-panel: Saved Jobs */}
          <div className="bg-slate-200 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-800 dark:text-white m-0">Saved Jobs</h3>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                7 Saved
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-200 dark:bg-gray-700/50">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Job Title</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Company</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide hidden md:table-cell">Location</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {savedJobs.map((job, i) => (
                    <tr key={i} className="hover:bg-gray-200 dark:hover:bg-gray-700/30 transition-colors">
                      <td className="px-5 py-3 font-medium text-gray-800 dark:text-gray-200">{job.title}</td>
                      <td className="px-5 py-3 text-gray-600 dark:text-gray-400">{job.company}</td>
                      <td className="px-5 py-3 text-gray-500 dark:text-gray-400 hidden md:table-cell">{job.location}</td>
                      <td className="px-5 py-3">
                        <button className="px-3 py-1 text-xs font-semibold bg-blue-900 dark:bg-blue-600 text-white rounded-lg hover:bg-blue-950 dark:hover:bg-blue-700 transition-colors cursor-pointer">
                          Apply
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </main>
    </>
  )
}

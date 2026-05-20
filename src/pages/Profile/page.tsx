import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const experience = [
  {
    role: 'Senior Frontend Engineer',
    company: 'Stripe',
    period: 'Jan 2022 – Present',
    location: 'San Francisco, CA (Remote)',
    desc: 'Led a team of 4 engineers to rebuild the payments dashboard using React & TypeScript. Reduced page load time by 40% and improved accessibility to WCAG AA standard.',
    tags: ['React', 'TypeScript', 'GraphQL', 'Figma'],
  },
  {
    role: 'Full-Stack Developer',
    company: 'Airbnb',
    period: 'Jun 2019 – Dec 2021',
    location: 'San Francisco, CA',
    desc: 'Built and maintained host-facing tools serving 4M+ hosts worldwide. Owned the listing creation flow end-to-end from design to deployment.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
  },
  {
    role: 'Junior Developer',
    company: 'StartupXYZ',
    period: 'Aug 2017 – May 2019',
    location: 'New York, NY',
    desc: 'Developed RESTful APIs and internal admin dashboards. Contributed to a 3x growth in platform users over 18 months.',
    tags: ['Node.js', 'Express', 'MongoDB', 'Vue.js'],
  },
]

const education = [
  {
    degree: 'B.Sc. Computer Science',
    school: 'University of California, Berkeley',
    period: '2013 – 2017',
    gpa: '3.8 / 4.0',
    icon: '🎓',
  },
  {
    degree: 'Full-Stack Web Development Bootcamp',
    school: 'App Academy',
    period: '2017',
    gpa: 'Top 5% of cohort',
    icon: '💻',
  },
]

const certifications = [
  { name: 'AWS Certified Solutions Architect',  issuer: 'Amazon Web Services', year: '2023', icon: '☁️' },
  { name: 'Google Professional Cloud Developer', issuer: 'Google Cloud',        year: '2022', icon: '🔷' },
  { name: 'Meta React Developer Certificate',    issuer: 'Meta / Coursera',     year: '2021', icon: '⚛️' },
]

const languages = [
  { lang: 'English',  level: 'Native',       pct: 100 },
  { lang: 'Spanish',  level: 'Professional', pct: 75  },
  { lang: 'Mandarin', level: 'Basic',        pct: 30  },
]

const applications = [
  { title: 'Senior Frontend Engineer', company: 'Google', date: 'May 1, 2025',  status: 'Under Review', cls: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200' },
  { title: 'Backend Engineer',         company: 'Stripe', date: 'Apr 28, 2025', status: 'Interview',    cls: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
  { title: 'Product Designer',         company: 'Figma',  date: 'Apr 22, 2025', status: 'Applied',      cls: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'   },
  { title: 'Data Scientist',           company: 'Meta',   date: 'Apr 18, 2025', status: 'Rejected',     cls: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'       },
]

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
            Please log in to view your profile.
          </p>
          <div className="flex gap-3 justify-center">
            <Link to="/login">
              <button className="px-6 py-2.5 bg-blue-900 dark:bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-950 dark:hover:bg-blue-700 transition-colors cursor-pointer">
                Login
              </button>
            </Link>
            <Link to="/signup">
              <button className="px-6 py-2.5 border-2 border-blue-900 dark:border-blue-400 text-blue-900 dark:text-blue-400 font-semibold rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors cursor-pointer">
                Sign Up
              </button>
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen py-10 px-4 bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-5xl mx-auto flex flex-col gap-6">

        {/* ── Hero Profile Card ─────────────────────────────────── */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">

          {/* Cover banner */}
          <div className="relative h-40 rounded-t-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&auto=format&fit=crop&q=90"
              alt="cover"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Avatar — sits BELOW the banner div so overflow-hidden can't clip it */}
          <div className="px-6">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 -mt-14 mb-4">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80"
                alt={user.name}
                className="w-28 h-28 rounded-full border-4 border-white dark:border-gray-800 shadow-xl object-cover object-center flex-shrink-0"
              />
              <div className="flex flex-wrap gap-2 pb-1">
                <Link to="/dashboard">
                  <button className="px-4 py-2 text-sm font-semibold bg-blue-900 dark:bg-blue-600 text-white rounded-xl hover:bg-blue-950 dark:hover:bg-blue-700 transition-colors cursor-pointer">
                    📊 Dashboard
                  </button>
                </Link>
                <button className="px-4 py-2 text-sm font-semibold border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer">
                  ✏️ Edit Profile
                </button>
                <Link to="/cart">
                  <button className="px-4 py-2 text-sm font-semibold border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer">
                    🔖 Saved Jobs
                  </button>
                </Link>
              </div>
            </div>
          </div>

          {/* Content below avatar */}
          <div className="px-6 pb-6">

            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{user.name}</h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                ✅ Open to Work
              </span>
            </div>
            <p className="text-blue-700 dark:text-blue-400 font-semibold text-sm">{user.role}</p>
            <p className="text-gray-600 dark:text-gray-400 text-sm mt-2 max-w-2xl leading-relaxed">{user.bio}</p>

            <div className="flex flex-wrap gap-5 mt-4 text-sm text-gray-500 dark:text-gray-400">
              <span className="flex items-center gap-1.5">📧 {user.email}</span>
              <span className="flex items-center gap-1.5">📞 {user.phone}</span>
              <span className="flex items-center gap-1.5">📍 {user.location}</span>
              <span className="flex items-center gap-1.5">📅 Joined {user.joinedDate}</span>
              <span className="flex items-center gap-1.5">🔗 <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">linkedin.com/in/johndoe</a></span>
              <span className="flex items-center gap-1.5">🐙 <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">github.com/johndoe</a></span>
            </div>
          </div>
        </div>

        {/* ── Stat Cards ───────────────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: '📄', value: '12', label: 'Applications Sent', color: 'text-blue-900 dark:text-blue-400' },
            { icon: '👁️', value: '48', label: 'Profile Views',     color: 'text-purple-700 dark:text-purple-400' },
            { icon: '🔖', value: '7',  label: 'Saved Jobs',        color: 'text-amber-700 dark:text-amber-400' },
            { icon: '✅', value: '3',  label: 'Interviews',        color: 'text-green-700 dark:text-green-400' },
          ].map((s, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
            >
              <span className="text-3xl mb-2">{s.icon}</span>
              <h3 className={`text-2xl font-bold m-0 ${s.color}`}>{s.value}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 m-0">{s.label}</p>
            </div>
          ))}
        </div>

        {/* ── Two-column: Account Details + Skills ─────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Account Details */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-base font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              👤 Account Details
            </h2>
            <div className="flex flex-col">
              {[
                { label: 'Full Name',    value: user.name },
                { label: 'Email',        value: user.email },
                { label: 'Phone',        value: user.phone },
                { label: 'Location',     value: user.location },
                { label: 'Account Type', value: user.role },
                { label: 'Member Since', value: user.joinedDate },
                { label: 'Profile URL',  value: 'hirehub.com/johndoe' },
                { label: 'Status',       value: 'Open to Work' },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-center py-2.5 border-b border-gray-100 dark:border-gray-700 last:border-0">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{label}</span>
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Skills + Languages */}
          <div className="flex flex-col gap-6">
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
            </div>

            {/* Languages */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-base font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                🌐 Languages
              </h2>
              <div className="flex flex-col gap-4">
                {languages.map(({ lang, level, pct }) => (
                  <div key={lang}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-gray-700 dark:text-gray-300">{lang}</span>
                      <span className="text-gray-500 dark:text-gray-400">{level}</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-blue-700 dark:bg-blue-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Work Experience ───────────────────────────────────── */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-base font-semibold text-gray-800 dark:text-white mb-5 flex items-center gap-2">
            💼 Work Experience
          </h2>
          <div className="flex flex-col gap-0">
            {experience.map((exp, i) => (
              <div key={i} className="flex gap-4 pb-6 last:pb-0 relative">
                {/* Timeline line */}
                {i < experience.length - 1 && (
                  <div className="absolute left-5 top-10 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700" />
                )}
                {/* Dot */}
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-lg flex-shrink-0 z-10">
                  💼
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-1 mb-1">
                    <div>
                      <h3 className="text-sm font-bold text-gray-800 dark:text-white">{exp.role}</h3>
                      <p className="text-sm text-blue-700 dark:text-blue-400 font-medium">{exp.company}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-gray-500 dark:text-gray-400 block">{exp.period}</span>
                      <span className="text-xs text-gray-400 dark:text-gray-500">{exp.location}</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-2">{exp.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map(tag => (
                      <span key={tag} className="px-2 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Education ─────────────────────────────────────────── */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-base font-semibold text-gray-800 dark:text-white mb-5 flex items-center gap-2">
            🎓 Education
          </h2>
          <div className="flex flex-col gap-4">
            {education.map((edu, i) => (
              <div key={i} className="flex items-start gap-4 pb-4 border-b border-gray-100 dark:border-gray-700 last:border-0 last:pb-0">
                <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center text-lg flex-shrink-0">
                  {edu.icon}
                </div>
                <div className="flex-1 flex flex-wrap justify-between gap-1">
                  <div>
                    <h3 className="text-sm font-bold text-gray-800 dark:text-white">{edu.degree}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-400">{edu.school}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">GPA / Result: {edu.gpa}</p>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{edu.period}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Certifications ────────────────────────────────────── */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-base font-semibold text-gray-800 dark:text-white mb-5 flex items-center gap-2">
            🏅 Certifications
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {certifications.map((cert, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center bg-gray-50 dark:bg-gray-700 rounded-xl p-4 border border-gray-200 dark:border-gray-600 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <span className="text-3xl mb-2">{cert.icon}</span>
                <h4 className="text-sm font-semibold text-gray-800 dark:text-white mb-1 leading-snug">{cert.name}</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">{cert.issuer}</p>
                <span className="mt-2 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  {cert.year}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Application Records ───────────────────────────────── */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-base font-semibold text-gray-800 dark:text-white flex items-center gap-2 m-0">
              📋 Application Records
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              {applications.length} Total
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-700/50">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Job Title</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Company</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide hidden md:table-cell">Applied On</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Status</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {applications.map((app, i) => (
                  <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="px-6 py-3 font-medium text-gray-800 dark:text-gray-200">{app.title}</td>
                    <td className="px-6 py-3 text-gray-600 dark:text-gray-400">{app.company}</td>
                    <td className="px-6 py-3 text-gray-500 dark:text-gray-400 hidden md:table-cell">{app.date}</td>
                    <td className="px-6 py-3">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${app.cls}`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="px-6 py-3">
                      <Link to="/dashboard">
                        <button className="px-3 py-1 text-xs font-semibold bg-blue-900 dark:bg-blue-600 text-white rounded-lg hover:bg-blue-950 dark:hover:bg-blue-700 transition-colors cursor-pointer">
                          View
                        </button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-3 border-t border-gray-100 dark:border-gray-700">
            <Link to="/dashboard">
              <button className="text-sm text-blue-700 dark:text-blue-400 font-medium hover:underline cursor-pointer bg-transparent border-0 p-0">
                View all in Dashboard →
              </button>
            </Link>
          </div>
        </div>

      </div>
    </main>
  )
}

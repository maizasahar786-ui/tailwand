import { Link } from 'react-router-dom'

const featuredJobs = [
  {
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop',
    alt: 'Frontend Engineer',
    logoColor: 'bg-blue-100 dark:bg-blue-900',
    logoEmoji: '🔵',
    company: 'Google',
    location: 'Mountain View, CA',
    title: 'Senior Frontend Engineer',
    desc: 'Build next-generation web experiences for billions of users worldwide.',
    badges: [
      { label: 'Full-time',   cls: 'bg-blue-100  text-blue-800  dark:bg-blue-900  dark:text-blue-200'  },
      { label: 'Remote',      cls: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
      { label: '$150k–$200k', cls: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200' },
    ],
  },
  {
    img: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&auto=format&fit=crop',
    alt: 'Backend Engineer',
    logoColor: 'bg-amber-100 dark:bg-amber-900',
    logoEmoji: '🚀',
    company: 'Stripe',
    location: 'San Francisco, CA',
    title: 'Backend Engineer (Node.js)',
    desc: 'Scale payment infrastructure serving millions of transactions daily.',
    badges: [
      { label: 'Full-time',   cls: 'bg-blue-100  text-blue-800  dark:bg-blue-900  dark:text-blue-200'  },
      { label: '$130k–$175k', cls: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200' },
    ],
  },
  {
    img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&auto=format&fit=crop',
    alt: 'Product Designer',
    logoColor: 'bg-green-100 dark:bg-green-900',
    logoEmoji: '🎨',
    company: 'Figma',
    location: 'New York, NY',
    title: 'Product Designer',
    desc: 'Shape the future of collaborative design tools used by millions.',
    badges: [
      { label: 'Full-time', cls: 'bg-blue-100  text-blue-800  dark:bg-blue-900  dark:text-blue-200'  },
      { label: 'Hybrid',    cls: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
    ],
  },
  {
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&auto=format&fit=crop',
    alt: 'Data Scientist',
    logoColor: 'bg-red-100 dark:bg-red-900',
    logoEmoji: '📊',
    company: 'Meta',
    location: 'Menlo Park, CA',
    title: 'Data Scientist',
    desc: 'Analyze massive datasets to drive product decisions at global scale.',
    badges: [
      { label: 'Full-time',   cls: 'bg-blue-100  text-blue-800  dark:bg-blue-900  dark:text-blue-200'  },
      { label: '$160k–$210k', cls: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200' },
    ],
  },
]

const categories = [
  { icon: '💻', label: 'Technology', count: '18,432 jobs' },
  { icon: '📈', label: 'Finance',    count: '7,210 jobs'  },
  { icon: '🏥', label: 'Healthcare', count: '9,540 jobs'  },
  { icon: '🎓', label: 'Education',  count: '4,870 jobs'  },
  { icon: '🛒', label: 'Marketing',  count: '6,130 jobs'  },
]

const steps = [
  { n: '1', title: 'Create Account',     desc: 'Sign up as a job seeker or employer in under 2 minutes.'         },
  { n: '2', title: 'Build Your Profile', desc: 'Upload your resume and skills so employers can find you.'         },
  { n: '3', title: 'Apply & Get Hired',  desc: 'Apply with one click and track your applications in real time.'   },
]

const companies = [
  { icon: '🏢', name: 'Google',    badge: 'Hiring',  cls: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
  { icon: '🍎', name: 'Apple',     badge: 'Hiring',  cls: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
  { icon: '📦', name: 'Amazon',    badge: 'Hiring',  cls: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
  { icon: '🔷', name: 'Microsoft', badge: 'Hiring',  cls: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
  { icon: '🚗', name: 'Tesla',     badge: 'Limited', cls: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200' },
]

/* Staggered float classes matching original animate-float-slow, -2, -3, -4 */
const floatCls = ['animate-float-slow', 'animate-float-slow-2', 'animate-float-slow-3', 'animate-float-slow-4']

export default function Home() {
  return (
    <main>

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section
        className="flex flex-col items-center justify-center text-center py-20 px-6 bg-gradient-to-br from-blue-900 to-blue-950 text-white"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1400&auto=format&fit=crop')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay',
        }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
          Find Your Dream Career With HireHub
        </h1>
        <p className="text-blue-100 text-lg max-w-lg mb-0">
          Browse thousands of jobs from top companies worldwide. Apply instantly and build your professional career.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-3 justify-center mt-7">
          <Link to="/services">
            <button className="px-8 py-3 text-base font-semibold bg-blue-900 text-white border-2 border-transparent rounded-xl hover:bg-blue-950 transition-all hover:-translate-y-0.5 hover:shadow-lg cursor-pointer">
              Browse Jobs
            </button>
          </Link>
          <Link to="/services">
            <button className="px-8 py-3 text-base font-semibold bg-transparent border-2 border-white text-white rounded-xl hover:bg-white/15 transition-all cursor-pointer">
              Post a Job
            </button>
          </Link>
        </div>

        {/* Search bar */}
        <div className="flex flex-wrap gap-2.5 justify-center mt-7 w-full max-w-2xl">
          <input
            type="text"
            placeholder="Job title, keyword..."
            className="flex-1 min-w-40 border-0 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none bg-white"
          />
          <input
            type="text"
            placeholder="Location"
            className="flex-1 min-w-40 border-0 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none bg-white"
          />
          <button className="px-7 py-3 bg-amber-500 border-2 border-amber-500 text-white font-semibold rounded-xl hover:bg-amber-600 hover:border-amber-600 transition-all cursor-pointer">
            Search
          </button>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────────────── */}
      <section className="bg-blue-950 py-7 px-8">
        <div className="flex flex-wrap justify-center gap-10 max-w-3xl mx-auto text-center">
          {[
            { val: '50K+',  label: 'Jobs Posted'  },
            { val: '12K+',  label: 'Companies'    },
            { val: '200K+', label: 'Candidates'   },
            { val: '98%',   label: 'Success Rate' },
          ].map(({ val, label }, i) => (
            <div key={i} className={floatCls[i]}>
              <h2 className="text-2xl font-bold text-amber-400 m-0">{val}</h2>
              <p className="text-gray-400 mt-1 mb-0 text-sm">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Main Content ─────────────────────────────────────────── */}
      <div className="flex-1 py-9 px-6 max-w-6xl w-full mx-auto">

        {/* Featured Jobs */}
        <div className="flex items-center justify-between flex-wrap gap-2 mb-5 pb-3 border-b-2 border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white m-0">Featured Jobs</h2>
          <Link to="/services">
            <button className="px-4 py-1.5 text-sm font-semibold bg-transparent border-2 border-blue-900 dark:border-blue-400 text-blue-900 dark:text-blue-400 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer">
              View All
            </button>
          </Link>
        </div>

        <div className="flex flex-wrap justify-center gap-5 my-6">
          {featuredJobs.map((job, i) => (
            <div
              key={i}
              className="flex flex-col bg-slate-200 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 w-70 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <img src={job.img} alt={job.alt} className="w-full h-auto object-contain rounded-md mb-3" />
              <div className="flex items-center gap-3 mb-2.5">
                <div className={`w-11 h-11 rounded-xl ${job.logoColor} flex items-center justify-center text-xl flex-shrink-0`}>
                  {job.logoEmoji}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-600 dark:text-gray-300 m-0 mb-0.5">{job.company}</h4>
                  <span className="text-gray-500 dark:text-gray-400 text-xs">{job.location}</span>
                </div>
              </div>
              <h3 className="text-base font-semibold text-gray-700 dark:text-gray-200 mb-1">{job.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-2.5 leading-relaxed">{job.desc}</p>
              <div className="flex gap-1.5 flex-wrap mb-3.5">
                {job.badges.map((b, j) => (
                  <span key={j} className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${b.cls}`}>
                    {b.label}
                  </span>
                ))}
              </div>
              <Link to="/dashboard">
                <button className="px-4 py-1.5 text-sm font-semibold bg-blue-900 dark:bg-blue-600 text-white rounded-xl hover:bg-blue-950 dark:hover:bg-blue-700 transition-colors cursor-pointer">
                  View Details
                </button>
              </Link>
            </div>
          ))}
        </div>

        <hr className="border-0 border-t border-gray-200 dark:border-gray-700 my-7" />

        {/* Browse by Category */}
        <div className="flex items-center justify-between flex-wrap gap-2 mb-5 pb-3 border-b-2 border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white m-0">Browse by Category</h2>
        </div>
        <div className="flex flex-wrap justify-center gap-5 my-6">
          {categories.map((cat, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center bg-slate-200 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-7 w-44 shadow-sm cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <span className="text-4xl mb-2.5">{cat.icon}</span>
              <h4 className="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">{cat.label}</h4>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                {cat.count}
              </span>
            </div>
          ))}
        </div>

        <hr className="border-0 border-t border-gray-200 dark:border-gray-700 my-7" />

        {/* How It Works */}
        <div className="flex items-center justify-between flex-wrap gap-2 mb-5 pb-3 border-b-2 border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white m-0">How HireHub Works</h2>
        </div>
        <div className="flex flex-wrap justify-center gap-5 my-6">
          {steps.map((step, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center bg-slate-200 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-7 w-60 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              {/* w-13 h-13 = 3.25rem — Tailwind v4 supports arbitrary, use size-13 */}
              <span className="size-13 rounded-full bg-blue-900 dark:bg-blue-600 text-white flex items-center justify-center text-xl font-bold mb-3.5 animate-float-slow">
                {step.n}
              </span>
              <h3 className="text-base font-semibold text-gray-700 dark:text-gray-200 mb-1">{step.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        <hr className="border-0 border-t border-gray-200 dark:border-gray-700 my-7" />

        {/* Top Hiring Companies */}
        <div className="flex items-center justify-between flex-wrap gap-2 mb-5 pb-3 border-b-2 border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white m-0">Top Hiring Companies</h2>
        </div>
        <div className="flex flex-wrap justify-center gap-5 my-6">
          {companies.map((co, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center bg-slate-200 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 w-40 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <span className="text-4xl mb-2.5">{co.icon}</span>
              <h4 className="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">{co.name}</h4>
              <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${co.cls}`}>
                {co.badge}
              </span>
            </div>
          ))}
        </div>

      </div>
    </main>
  )
}

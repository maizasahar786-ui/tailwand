import { useState } from 'react'
import { Link } from 'react-router-dom'

interface SavedJob {
  id: number
  title: string
  company: string
  location: string
  type: string
  salary: string
  logo: string
  saved: string
}

const initialJobs: SavedJob[] = [
  { id: 1, title: 'Senior Frontend Engineer', company: 'Google',    location: 'Mountain View, CA', type: 'Full-time', salary: '$150k–$200k', logo: '🔵', saved: 'May 10, 2025' },
  { id: 2, title: 'iOS Developer',            company: 'Apple',     location: 'Cupertino, CA',     type: 'Full-time', salary: '$140k–$180k', logo: '🍎', saved: 'May 8, 2025'  },
  { id: 3, title: 'Cloud Architect',          company: 'Microsoft', location: 'Redmond, WA',       type: 'Hybrid',    salary: '$160k–$210k', logo: '🔷', saved: 'May 5, 2025'  },
  { id: 4, title: 'ML Engineer',              company: 'OpenAI',    location: 'Remote',             type: 'Remote',    salary: '$180k–$240k', logo: '🤖', saved: 'May 3, 2025'  },
  { id: 5, title: 'Product Manager',          company: 'Airbnb',    location: 'San Francisco, CA', type: 'Full-time', salary: '$130k–$170k', logo: '🏠', saved: 'Apr 30, 2025' },
]

export default function Cart() {
  const [jobs, setJobs] = useState<SavedJob[]>(initialJobs)

  function removeJob(id: number) {
    setJobs(prev => prev.filter(j => j.id !== id))
  }

  return (
    <>
      {/* Hero Banner */}
      <section
        className="flex flex-col items-center justify-center text-center py-20 px-6 text-white relative"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1400&auto=format&fit=crop&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-blue-950/70" />
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">🔖 Saved Jobs</h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Jobs you've bookmarked — ready to apply whenever you are.
          </p>
        </div>
      </section>

      <main className="flex-1 py-10 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Sub-header */}
        <div className="flex items-center justify-between flex-wrap gap-3 mb-8">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {jobs.length} job{jobs.length !== 1 ? 's' : ''} saved
          </p>
          <Link to="/services">
            <button className="px-4 py-2 text-sm font-semibold bg-blue-900 dark:bg-blue-600 text-white rounded-xl hover:bg-blue-950 dark:hover:bg-blue-700 transition-colors cursor-pointer">
              Browse More Jobs
            </button>
          </Link>
        </div>

        {jobs.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-16 text-center">
            <span className="text-6xl">📭</span>
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mt-4 mb-2">No saved jobs yet</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">Browse jobs and save the ones you're interested in.</p>
            <Link to="/services">
              <button className="px-6 py-2.5 bg-blue-900 dark:bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-950 dark:hover:bg-blue-700 transition-colors cursor-pointer">
                Browse Jobs
              </button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {jobs.map(job => (
              <div
                key={job.id}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-2xl flex-shrink-0">
                      {job.logo}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 dark:text-white text-base mb-0.5">{job.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{job.company} · {job.location}</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                          {job.type}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200">
                          {job.salary}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">Saved on {job.saved}</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 flex-shrink-0">
                    <button className="px-4 py-1.5 text-sm font-semibold bg-blue-900 dark:bg-blue-600 text-white rounded-xl hover:bg-blue-950 dark:hover:bg-blue-700 transition-colors cursor-pointer">
                      Apply Now
                    </button>
                    <button
                      onClick={() => removeJob(job.id)}
                      className="px-4 py-1.5 text-sm font-semibold border border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Summary */}
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Ready to apply? Submit applications to all saved jobs at once.
                </p>
                <button className="px-6 py-2.5 bg-green-700 text-white font-semibold rounded-xl hover:bg-green-800 transition-colors cursor-pointer">
                  Apply to All ({jobs.length})
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
    </>
  )
}

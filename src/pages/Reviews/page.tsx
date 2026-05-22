import { useState } from 'react'

const reviews = [
  {
    name: 'Alex Thompson',
    role: 'Software Engineer',
    company: 'Hired at Google',
    avatar: 'https://ui-avatars.com/api/?name=Alex+Thompson&background=1e3a5f&color=fff&size=64',
    rating: 5,
    date: 'April 2025',
    text: 'HireHub completely transformed my job search. Within 3 weeks I had 5 interviews and landed my dream role at Google. The AI matching is incredibly accurate.',
  },
  {
    name: 'Priya Sharma',
    role: 'Product Manager',
    company: 'Hired at Airbnb',
    avatar: 'https://ui-avatars.com/api/?name=Priya+Sharma&background=7c3aed&color=fff&size=64',
    rating: 5,
    date: 'March 2025',
    text: 'The platform is clean, fast, and actually works. I applied to 12 jobs and got callbacks from 8 of them. The resume builder alone is worth signing up for.',
  },
  {
    name: 'Marcus Lee',
    role: 'Data Scientist',
    company: 'Hired at Meta',
    avatar: 'https://ui-avatars.com/api/?name=Marcus+Lee&background=059669&color=fff&size=64',
    rating: 4,
    date: 'March 2025',
    text: 'Great experience overall. The job recommendations were spot-on for my skill set. Would love to see more filtering options, but the core product is excellent.',
  },
  {
    name: 'Sarah Mitchell',
    role: 'UX Designer',
    company: 'Hired at Figma',
    avatar: 'https://ui-avatars.com/api/?name=Sarah+Mitchell&background=dc2626&color=fff&size=64',
    rating: 5,
    date: 'February 2025',
    text: 'As a designer, I appreciate how polished the HireHub interface is. It made the stressful job search process feel manageable. Found my perfect role in 2 weeks.',
  },
  {
    name: 'James Park',
    role: 'DevOps Engineer',
    company: 'Hired at Amazon',
    avatar: 'https://ui-avatars.com/api/?name=James+Park&background=d97706&color=fff&size=64',
    rating: 5,
    date: 'February 2025',
    text: 'The application tracking dashboard is a game changer. I always knew exactly where I stood with each company. Highly recommend to any tech professional.',
  },
  {
    name: 'Fatima Al-Hassan',
    role: 'Backend Developer',
    company: 'Hired at Stripe',
    avatar: 'https://ui-avatars.com/api/?name=Fatima+Al-Hassan&background=0891b2&color=fff&size=64',
    rating: 4,
    date: 'January 2025',
    text: 'Solid platform with real results. The employer profiles are detailed and transparent. I knew exactly what I was applying for before every interview.',
  },
]

const stats = [
  { val: '4.9', label: 'Average Rating', icon: '⭐' },
  { val: '98%', label: 'Would Recommend', icon: '👍' },
  { val: '200K+', label: 'Happy Users', icon: '😊' },
  { val: '50K+', label: 'Jobs Filled', icon: '✅' },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} className={i <= count ? 'text-amber-400' : 'text-gray-300 dark:text-gray-600'}>
          ★
        </span>
      ))}
    </div>
  )
}

export default function Reviews() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', role: '', rating: 5, text: '' })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (form.name && form.text) setSubmitted(true)
  }

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">

      {/* Hero Banner */}
      <section
        className="flex flex-col items-center justify-center text-center py-20 px-6 text-white relative"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1400&auto=format&fit=crop&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-blue-950/70" />
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">What Our Users Say</h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Real stories from real professionals who found their dream jobs through HireHub.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col gap-12">

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((s, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 text-center shadow-sm"
            >
              <span className="text-3xl">{s.icon}</span>
              <p className="text-2xl font-bold text-blue-900 dark:text-blue-400 mt-2 mb-0">{s.val}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Reviews Grid */}
        <section>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">User Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.map((r, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={r.avatar}
                    alt={r.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white text-sm m-0">{r.name}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 m-0">{r.role}</p>
                    <span className="text-xs font-medium text-green-700 dark:text-green-400">{r.company}</span>
                  </div>
                </div>
                <Stars count={r.rating} />
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mt-3 flex-1">
                  "{r.text}"
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-4">{r.date}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Leave a Review */}
        <section className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Leave a Review</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">Share your HireHub experience with the community.</p>

          {submitted ? (
            <div className="text-center py-8">
              <span className="text-5xl">🎉</span>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mt-4 mb-2">Thank you for your review!</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-4">Your feedback helps us improve HireHub for everyone.</p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-5 py-2 text-sm font-semibold bg-blue-900 dark:bg-blue-600 text-white rounded-xl hover:bg-blue-950 dark:hover:bg-blue-700 transition-colors cursor-pointer"
              >
                Write Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Your Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white text-sm outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Your Role</label>
                  <input
                    type="text"
                    placeholder="Software Engineer"
                    value={form.role}
                    onChange={e => setForm(p => ({ ...p, role: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white text-sm outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(n => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setForm(p => ({ ...p, rating: n }))}
                      className={`text-2xl transition-transform hover:scale-110 cursor-pointer bg-transparent border-0 p-0
                        ${n <= form.rating ? 'text-amber-400' : 'text-gray-300 dark:text-gray-600'}`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Your Review</label>
                <textarea
                  placeholder="Share your experience with HireHub..."
                  value={form.text}
                  onChange={e => setForm(p => ({ ...p, text: e.target.value }))}
                  required
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white text-sm outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 bg-blue-900 dark:bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-950 dark:hover:bg-blue-700 transition-colors cursor-pointer"
              >
                Submit Review
              </button>
            </form>
          )}
        </section>

      </div>
    </main>
  )
}

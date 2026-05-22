import { Link } from 'react-router-dom'

const services = [
  { icon: '🔍', title: 'Smart Job Matching',  desc: 'AI-powered recommendations connect you with roles matching your skills and preferences.' },
  { icon: '📄', title: 'Resume Builder',       desc: 'Create a professional resume using our guided builder with ATS-optimized templates.'     },
  { icon: '📢', title: 'Job Posting',          desc: 'Employers can post jobs to reach thousands of qualified candidates instantly.'            },
  { icon: '📊', title: 'Analytics Dashboard', desc: 'Track applications, views, and hiring metrics with our real-time analytics tools.'        },
  { icon: '🎓', title: 'Career Coaching',      desc: 'Connect with expert career coaches for interview prep and career advancement tips.'       },
  { icon: '🔔', title: 'Job Alerts',           desc: 'Get instant email and SMS alerts for new jobs that match your saved preferences.'         },
]

const faqs = [
  { q: 'Is HireHub free to use?',               a: 'Yes! Our Free plan gives you access to browse jobs and apply to up to 5 jobs per month at no cost.' },
  { q: 'How do I post a job as an employer?',   a: 'Sign up for an Employer or Enterprise account, then navigate to "Post a Job" from your dashboard. It takes less than 5 minutes.' },
  { q: 'Can I cancel my subscription anytime?', a: 'Absolutely. You can cancel your Pro or Enterprise subscription at any time from your account settings with no cancellation fees.' },
]

export default function Services() {
  return (
    <>
      {/* Hero Banner */}
      <section
        className="flex flex-col items-center justify-center text-center py-20 px-6 text-white relative"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1400&auto=format&fit=crop&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-blue-950/70" />
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Powerful tools for job seekers and employers to connect, hire, and grow careers.
          </p>
        </div>
      </section>

      {/* page-content */}
      <main className="flex-1 py-9 px-6 max-w-6xl w-full mx-auto">

        {/* What We Offer */}
        <div className="flex items-center justify-between flex-wrap gap-2 mb-5 pb-3 border-b-2 border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white m-0">What We Offer</h2>
        </div>
        {/* card-container: flex-wrap, gap-5, justify-center */}
        <div className="flex flex-wrap justify-center gap-5 my-6">
          {services.map((s, i) => (
            /* card step-card */
            <div
              key={i}
              className="flex flex-col bg-slate-200 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 w-72 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <span className="text-4xl mb-3">{s.icon}</span>
              <h3 className="text-base font-semibold text-gray-700 dark:text-gray-200 mb-1">{s.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <hr className="border-0 border-t border-gray-200 dark:border-gray-700 my-7" />

        {/* Pricing Plans */}
        <div className="flex items-center justify-between flex-wrap gap-2 mb-5 pb-3 border-b-2 border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white m-0">Pricing Plans</h2>
        </div>
        <div className="flex flex-wrap justify-center gap-5 my-6 items-start">

          {/* Free */}
          <div className="flex flex-col bg-slate-200 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-7 w-72 shadow-sm gap-4">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white">Free</h3>
            <div>
              <span className="text-4xl font-bold text-gray-800 dark:text-white">$0</span>
              <span className="text-gray-500 dark:text-gray-400 text-sm ml-1">/ forever</span>
            </div>
            <ul className="flex flex-col gap-2 text-sm text-gray-600 dark:text-gray-400">
              {['Browse unlimited jobs', 'Apply to 5 jobs/month', 'Basic profile', 'Email alerts'].map(f => (
                <li key={f} className="flex items-center gap-2"><span className="text-green-600">✓</span>{f}</li>
              ))}
            </ul>
            <Link to="/signup">
              <button className="w-full py-2.5 border-2 border-blue-900 dark:border-blue-400 text-blue-900 dark:text-blue-400 font-semibold rounded-xl hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors cursor-pointer bg-transparent">
                Get Started
              </button>
            </Link>
          </div>

          {/* Pro — featured, scale-105, blue bg */}
          <div className="flex flex-col bg-blue-900 dark:bg-blue-800 border-2 border-blue-700 rounded-2xl p-7 w-72 shadow-xl gap-4 scale-105">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white">Pro</h3>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-400 text-amber-900">
                Most Popular
              </span>
            </div>
            <div>
              <span className="text-4xl font-bold text-white">$19</span>
              <span className="text-blue-200 text-sm ml-1">/ month</span>
            </div>
            <ul className="flex flex-col gap-2 text-sm text-blue-100">
              {['Unlimited job applications', 'Featured profile badge', 'Resume builder access', 'Priority job alerts', '1 coaching session/month'].map(f => (
                <li key={f} className="flex items-center gap-2"><span className="text-amber-400">✓</span>{f}</li>
              ))}
            </ul>
            <Link to="/signup">
              <button className="w-full py-2.5 bg-white text-blue-900 font-semibold rounded-xl hover:bg-blue-50 transition-colors cursor-pointer border-0">
                Get Pro
              </button>
            </Link>
          </div>

          {/* Enterprise */}
          <div className="flex flex-col bg-slate-200 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-7 w-72 shadow-sm gap-4">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white">Enterprise</h3>
            <div>
              <span className="text-4xl font-bold text-gray-800 dark:text-white">$99</span>
              <span className="text-gray-500 dark:text-gray-400 text-sm ml-1">/ month</span>
            </div>
            <ul className="flex flex-col gap-2 text-sm text-gray-600 dark:text-gray-400">
              {['Unlimited job postings', 'Advanced analytics', 'Dedicated account manager', 'Applicant tracking system', 'Team collaboration tools'].map(f => (
                <li key={f} className="flex items-center gap-2"><span className="text-green-600">✓</span>{f}</li>
              ))}
            </ul>
            <Link to="/contact">
              <button className="w-full py-2.5 border-2 border-blue-900 dark:border-blue-400 text-blue-900 dark:text-blue-400 font-semibold rounded-xl hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors cursor-pointer bg-transparent">
                Contact Sales
              </button>
            </Link>
          </div>
        </div>

        <hr className="border-0 border-t border-gray-200 dark:border-gray-700 my-7" />

        {/* FAQ */}
        <div className="flex items-center justify-between flex-wrap gap-2 mb-5 pb-3 border-b-2 border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white m-0">Frequently Asked Questions</h2>
        </div>
        <div className="flex flex-col gap-4 my-6 max-w-3xl mx-auto w-full">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-slate-200 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm"
            >
              <h3 className="text-base font-semibold text-gray-700 dark:text-gray-200 mb-2">{faq.q}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>

      </main>
    </>
  )
}

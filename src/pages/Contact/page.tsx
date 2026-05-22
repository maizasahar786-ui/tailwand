import { useState } from 'react'

const contactInfoCards = [
  { icon: '📧', title: 'Email Us',   lines: ['support@hirehub.com', 'We reply within 24 hours.']  },
  { icon: '📞', title: 'Call Us',    lines: ['+1 (800) 555-0199',   'Mon–Fri, 9AM–6PM EST']       },
  { icon: '📍', title: 'Office',     lines: ['123 Hire Street',     'San Francisco, CA 94105']    },
  { icon: '💬', title: 'Live Chat',  lines: ['Available on dashboard', 'Real-time support']       },
]

const socialLinks = [
  { icon: '🔗', name: 'LinkedIn',    handle: '@HireHub'   },
  { icon: '🐦', name: 'Twitter / X', handle: '@HireHubHQ' },
  { icon: '📘', name: 'Facebook',    handle: 'HireHub'    },
  { icon: '📸', name: 'Instagram',   handle: '@hirehub'   },
]

export default function Contact() {
  const [form, setForm]     = useState({ fname: '', lname: '', email: '', subject: 'General Inquiry', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent]     = useState(false)

  function update(field: string, value: string) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs: Record<string, string> = {}
    if (!form.fname.trim())                       errs.fname   = 'Required field.'
    if (!/\S+@\S+\.\S+/.test(form.email))         errs.email   = 'Enter a valid email.'
    if (!form.message.trim())                     errs.message = 'Message cannot be empty.'
    setErrors(errs)
    if (Object.keys(errs).length === 0) setSent(true)
  }

  const inputCls =
    'w-full mt-1 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 ' +
    'bg-white dark:bg-gray-700 text-gray-800 dark:text-white text-sm ' +
    'outline-none focus:ring-2 focus:ring-blue-500 transition-colors'
  const labelCls = 'text-sm font-medium text-gray-700 dark:text-gray-300'

  return (
    <>
      {/* Hero Banner */}
      <section
        className="flex flex-col items-center justify-center text-center py-20 px-6 text-white relative"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1400&auto=format&fit=crop&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-blue-950/70" />
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Have a question or need help? Our team is here for you 24/7.
          </p>
        </div>
      </section>

      {/* page-content */}
      <main className="flex-1 py-9 px-6 max-w-6xl w-full mx-auto">

        {/* contact-wrapper: info + form side by side */}
        <div className="flex flex-col lg:flex-row gap-8">

          {/* contact-info: stacked info cards */}
          <div className="flex flex-col gap-4 lg:w-80 flex-shrink-0">
            {contactInfoCards.map((card, i) => (
              /* contact-info-card */
              <div
                key={i}
                className="flex items-start gap-4 bg-slate-200 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 shadow-sm"
              >
                <span className="text-3xl flex-shrink-0">{card.icon}</span>
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 dark:text-white mb-1">{card.title}</h4>
                  {card.lines.map((line, j) => (
                    <p key={j} className="text-xs text-gray-500 dark:text-gray-400 m-0">{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* contact-form-wrap */}
          <div className="flex-1">
            {/* form-container */}
            <div className="bg-slate-200 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-8 shadow-sm">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-1">Send a Message</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Fill out the form and we will get back to you shortly.</p>

              {sent ? (
                /* success state */
                <div className="bg-slate-100 dark:bg-gray-700 rounded-2xl p-8 text-center">
                  <p className="text-base font-semibold text-green-700 dark:text-green-400 mb-4">
                    ✅ Message sent! We'll get back to you within 24 hours.
                  </p>
                  <button
                    className="px-5 py-2 text-sm font-semibold bg-blue-900 dark:bg-blue-600 text-white rounded-xl hover:bg-blue-950 dark:hover:bg-blue-700 transition-colors cursor-pointer border-0"
                    onClick={() => setSent(false)}
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                  {/* form-two-col */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelCls}>First Name</label>
                      <input type="text" placeholder="John" value={form.fname} onChange={e => update('fname', e.target.value)} className={inputCls} />
                      {errors.fname && <span className="block text-red-500 text-xs mt-1">{errors.fname}</span>}
                    </div>
                    <div>
                      <label className={labelCls}>Last Name</label>
                      <input type="text" placeholder="Doe" value={form.lname} onChange={e => update('lname', e.target.value)} className={inputCls} />
                    </div>
                  </div>

                  <div>
                    <label className={labelCls}>Email Address</label>
                    <input type="email" placeholder="you@example.com" value={form.email} onChange={e => update('email', e.target.value)} className={inputCls} />
                    {errors.email && <span className="block text-red-500 text-xs mt-1">{errors.email}</span>}
                  </div>

                  <div>
                    <label className={labelCls}>Subject</label>
                    <select value={form.subject} onChange={e => update('subject', e.target.value)} className={inputCls}>
                      <option>General Inquiry</option>
                      <option>Job Posting Support</option>
                      <option>Account Issue</option>
                      <option>Billing</option>
                      <option>Partnership</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelCls}>Message</label>
                    <textarea
                      placeholder="Write your message here..."
                      value={form.message}
                      onChange={e => update('message', e.target.value)}
                      rows={4}
                      className={`${inputCls} resize-none`}
                    />
                    {errors.message && <span className="block text-red-500 text-xs mt-1">{errors.message}</span>}
                  </div>

                  {/* lg-button */}
                  <button
                    type="submit"
                    className="w-full py-3 bg-blue-900 dark:bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-950 dark:hover:bg-blue-700 transition-colors cursor-pointer border-0"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <hr className="border-0 border-t border-gray-200 dark:border-gray-700 my-7" />

        {/* Follow Us */}
        <div className="flex items-center justify-between flex-wrap gap-2 mb-5 pb-3 border-b-2 border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white m-0">Follow Us</h2>
        </div>
        <div className="flex flex-wrap justify-center gap-5 my-6">
          {socialLinks.map((s, i) => (
            /* category-card */
            <div
              key={i}
              className="flex flex-col items-center text-center bg-slate-200 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-7 w-44 shadow-sm cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <span className="text-4xl mb-2.5">{s.icon}</span>
              <h4 className="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">{s.name}</h4>
              <a href="#" className="text-blue-700 dark:text-blue-400 text-xs hover:underline">{s.handle}</a>
            </div>
          ))}
        </div>

      </main>
    </>
  )
}

const teamMembers = [
  {
    name: 'Sarah Johnson',
    role: 'CEO & Co-Founder',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80',
    bio: 'Former Google engineer with 12+ years in tech recruitment and HR technology.',
  },
  {
    name: 'Michael Chen',
    role: 'CTO & Co-Founder',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    bio: 'Full-stack architect who built scalable platforms serving millions of users.',
  },
  {
    name: 'Aisha Patel',
    role: 'Head of Product',
    img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&auto=format&fit=crop&q=80',
    bio: 'Product leader passionate about creating seamless user experiences in HR tech.',
  },
  {
    name: 'David Kim',
    role: 'Head of Engineering',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
    bio: 'Leads a team of 30+ engineers building the future of job matching technology.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Head of Marketing',
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&auto=format&fit=crop&q=80',
    bio: 'Growth strategist who scaled HireHub from 0 to 200K+ users in 18 months.',
  },
  {
    name: 'James Wilson',
    role: 'Head of Sales',
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80',
    bio: 'Enterprise sales expert with a track record of closing Fortune 500 partnerships.',
  },
]

const values = [
  { icon: '🤝', title: 'Trust',        desc: 'We build honest, transparent relationships with job seekers and employers alike.' },
  { icon: '🚀', title: 'Innovation',   desc: 'We constantly push boundaries to deliver smarter, faster hiring solutions.' },
  { icon: '🌍', title: 'Inclusivity',  desc: 'We believe every professional deserves equal access to great opportunities.' },
  { icon: '💡', title: 'Excellence',   desc: 'We hold ourselves to the highest standards in everything we build and deliver.' },
]

export default function About() {
  return (
    <main>
      {/* Hero Banner */}
      <section
        className="flex flex-col items-center justify-center text-center py-24 px-6 text-white relative"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&auto=format&fit=crop&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-blue-950/70" />
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About HireHub</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            We're on a mission to connect talented professionals with the companies that need them most — making hiring faster, smarter, and more human.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col gap-16">

        {/* Company Introduction */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">Who We Are</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              HireHub was founded in 2024 with a simple belief: finding the right job — or the right candidate — shouldn't be complicated. We built a platform that cuts through the noise and connects people with real opportunities.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              Today, HireHub serves over 200,000 job seekers and 12,000 companies worldwide. From startups to Fortune 500s, our platform powers hiring at every scale.
            </p>
            <div className="flex flex-wrap gap-4 mt-6">
              {[
                { val: '200K+', label: 'Job Seekers' },
                { val: '12K+',  label: 'Companies' },
                { val: '50K+',  label: 'Jobs Posted' },
                { val: '98%',   label: 'Satisfaction' },
              ].map(({ val, label }) => (
                <div key={label} className="text-center">
                  <p className="text-2xl font-bold text-blue-900 dark:text-blue-400 m-0">{val}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 m-0">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&auto=format&fit=crop"
              alt="HireHub team working"
              className="w-full h-72 object-cover"
            />
          </div>
        </section>

        {/* Mission & Vision */}
        <section>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-8 text-center">Mission &amp; Vision</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-900 dark:bg-blue-800 text-white rounded-2xl p-8">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-3">Our Mission</h3>
              <p className="text-blue-100 leading-relaxed">
                To democratize access to career opportunities by building the most intelligent, inclusive, and efficient job marketplace in the world — empowering every professional to find work that matters to them.
              </p>
            </div>
            <div className="bg-slate-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-8">
              <div className="text-4xl mb-4">🔭</div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">Our Vision</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                A world where talent is never wasted and every company can find the right people to achieve their goals. We envision a future where hiring is seamless, fair, and powered by meaningful human connections.
              </p>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-8 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <span className="text-4xl">{v.icon}</span>
                <h3 className="text-base font-semibold text-gray-800 dark:text-white mt-3 mb-2">{v.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section>
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-3">Meet Our Team</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              The passionate people behind HireHub — building the future of work, one connection at a time.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-56 object-cover object-top"
                />
                <div className="p-5">
                  <h3 className="text-base font-bold text-gray-800 dark:text-white mb-0.5">{member.name}</h3>
                  <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-2">{member.role}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{member.bio}</p>
                  <div className="flex gap-2 mt-4">
                    <a href="#" className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-sm hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors">🔗</a>
                    <a href="#" className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-sm hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors">🐦</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-r from-blue-900 to-blue-700 dark:from-blue-800 dark:to-blue-600 rounded-2xl p-10 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Ready to Join HireHub?</h2>
          <p className="text-blue-100 mb-6 max-w-md mx-auto">
            Whether you're looking for your next role or your next hire, we're here to help.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href="/register">
              <button className="px-6 py-3 bg-white text-blue-900 font-semibold rounded-xl hover:bg-blue-50 transition-colors cursor-pointer">
                Get Started Free
              </button>
            </a>
            <a href="/contact">
              <button className="px-6 py-3 border-2 border-white text-white font-semibold rounded-xl hover:bg-white/15 transition-colors cursor-pointer">
                Contact Us
              </button>
            </a>
          </div>
        </section>

      </div>
    </main>
  )
}

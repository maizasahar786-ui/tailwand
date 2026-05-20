import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import { useEffect } from 'react'
import Navbar    from './components/Navbar/page'
import Footer    from './components/Footer/page'
import Home      from './pages/Home/page'
import Login     from './pages/Login/page'
import Signup    from './pages/Signup/page'
import Dashboard from './pages/Dashboard/page'
import Services  from './pages/Services/page'
import Contact   from './pages/Contact/page'
import About     from './pages/About/page'
import Cart      from './pages/Cart/page'
import Profile   from './pages/Profile/page'
import Reviews   from './pages/Reviews/page'

/* Auto-login with a demo user so Profile/Dashboard always render */
function AutoLogin() {
  const { login, user } = useAuth()
  useEffect(() => {
    if (!user) {
      login({
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+1 (555) 234-5678',
        role: 'Job Seeker',
        location: 'San Francisco, CA',
        bio: 'Passionate full-stack developer with 5+ years of experience building scalable web applications. Open to remote and hybrid opportunities.',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
        joinedDate: 'January 2024',
        skills: ['React', 'TypeScript', 'Node.js', 'Python', 'GraphQL', 'AWS', 'Docker', 'PostgreSQL'],
      })
    }
  }, [])
  return null
}

function App() {
  return (
    <AuthProvider>
    <ThemeProvider>
      <BrowserRouter>
        <AutoLogin />
        {/*
          bg-gray-300 matches the original exactly.
          dark:bg-gray-900 is the dark-mode equivalent.
        */}
        <div className="min-h-screen flex flex-col bg-gray-300 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
          <Navbar />
          <Routes>
            <Route path="/"          element={<Home />} />
            <Route path="/login"     element={<Login />} />
            <Route path="/signup"    element={<Signup />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/services"  element={<Services />} />
            <Route path="/contact"   element={<Contact />} />
            <Route path="/about"     element={<About />} />
            <Route path="/cart"      element={<Cart />} />
            <Route path="/profile"   element={<Profile />} />
            <Route path="/reviews"   element={<Reviews />} />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
    </AuthProvider>
  )
}

export default App

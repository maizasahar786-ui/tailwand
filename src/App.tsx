import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import Navbar    from './components/Navbar/page'
import Footer    from './components/Footer/page'
import Home      from './pages/Home/page'
import Login     from './pages/Login/page'
import Signup    from './pages/Signup/page'
import Dashboard from './pages/Dashboard/page'
import Services  from './pages/Services/page'
import Contact   from './pages/Contact/page'

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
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
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App

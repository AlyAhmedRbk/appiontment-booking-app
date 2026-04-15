import { useState, useContext, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { LogOut, Calendar, Shield, Menu, X, User } from 'lucide-react'
import { AuthContext } from '../../context/AuthContext'
import Button from '../ui/Button'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../utils/cn'

export default function Navbar() {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()
  const location = useLocation()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Book', path: '/book' },
    { name: 'My Bookings', path: '/my-bookings', private: true },
  ]

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        isScrolled ? "py-3" : "py-6"
      )}
    >
      <div className={cn(
        "max-w-7xl mx-auto px-6 py-3 rounded-3xl flex justify-between items-center transition-all duration-300",
        isScrolled ? "glass-darker shadow-premium py-3" : "bg-transparent"
      )}>
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-glow group-hover:scale-110 transition-transform">
            B
          </div>
          <span className="text-2xl font-bold tracking-tighter text-white">bookly</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            (!link.private || user) && (
              <Link 
                key={link.path} 
                to={link.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-white",
                  location.pathname === link.path ? "text-white" : "text-muted-foreground"
                )}
              >
                {link.name}
              </Link>
            )
          ))}

          <div className="h-4 w-[1px] bg-border mx-2" />

          {user ? (
            <div className="flex items-center gap-4">
              <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="text-muted-foreground hover:text-white transition-colors">
                {user.role === 'admin' ? <Shield size={20} /> : <User size={20} />}
              </Link>
              
              <Button variant="outline" size="sm" onClick={handleLogout} className="rounded-xl border-white/10">
                <LogOut size={16} className="mr-2" />
                Sign out
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">
                Login
              </Link>
              <Link to="/register">
                <Button size="sm" className="rounded-xl">Get Started</Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-6 right-6 glass shadow-premium rounded-3xl p-6 flex flex-col gap-6 md:hidden z-40"
          >
            {navLinks.map((link) => (
              (!link.private || user) && (
                <Link 
                  key={link.path} 
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-white"
                >
                  {link.name}
                </Link>
              )
            ))}
            <hr className="border-border" />
            {user ? (
               <Button onClick={handleLogout} className="w-full">
                Logout
               </Button>
            ) : (
              <div className="flex flex-col gap-4">
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full">Login</Button>
                </Link>
                <Link to="/register" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button className="w-full">Get Started</Button>
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
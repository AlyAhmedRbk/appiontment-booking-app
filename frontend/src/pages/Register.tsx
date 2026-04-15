import { useState, useContext } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import { motion } from 'framer-motion'
import { Mail, Lock, User, ArrowRight, CheckCircle2 } from 'lucide-react'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const { register } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const success = await register(name, email, password)
    if (success) navigate('/login')
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden bg-background pt-20 pb-12">
      {/* Decorative Gradients */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[120px]" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[520px] z-10"
      >
        <div className="text-center mb-10">
          <motion.div 
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            className="w-16 h-16 premium-gradient rounded-2xl flex items-center justify-center shadow-glow mx-auto mb-6"
          >
            <span className="text-white text-3xl font-bold tracking-tighter">B</span>
          </motion.div>
          <h1 className="text-4xl font-bold text-white tracking-tight mb-3">Create an account</h1>
          <p className="text-muted-foreground text-lg">Join thousands of people scheduling smarter</p>
        </div>

        <Card className="glass shadow-premium">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground ml-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-14"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-14"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  type="password"
                  placeholder="Min 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-14"
                  required
                />
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full mt-4" 
              size="lg"
              isLoading={loading}
            >
              Get Started <ArrowRight className="ml-2" size={18} />
            </Button>
          </form>

          <div className="mt-8 pt-8 border-t border-border">
             <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 size={16} className="text-primary" />
                    <span>Free 14-day trial of Pro features</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 size={16} className="text-primary" />
                    <span>No credit card required</span>
                </div>
             </div>
          </div>

          <p className="text-center mt-8 text-muted-foreground text-sm">
            Already have an account?{' '}
            <Link 
              to="/login" 
              className="text-primary hover:text-primary/80 font-semibold transition-colors"
            >
              Log in instead
            </Link>
          </p>
        </Card>
      </motion.div>
    </div>
  )
}
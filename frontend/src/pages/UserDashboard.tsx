import { useContext, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import AppointmentCard from '../components/AppointmentCard'
import { appointmentAPI } from '../services/api'
import { toast } from 'sonner'
import { motion } from 'framer-motion'
import { Calendar, Plus, Clock, TrendingUp, User as UserIcon, ArrowRight, ShieldCheck } from 'lucide-react'
import { cn } from '../utils/cn'

export default function UserDashboard() {
  const { user } = useContext(AuthContext)
  const [upcomingBookings, setUpcomingBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUpcoming = async () => {
      try {
        const res = await appointmentAPI.getMyBookings()
        // Filter for confirmed/booked appointments that are in the future (simplified for now)
        setUpcomingBookings(res.data.filter((b: any) => b.status === 'confirmed' || b.status === 'booked'))
      } catch (err) {
        toast.error("Failed to load your schedule")
      } finally {
        setLoading(false)
      }
    }
    fetchUpcoming()
  }, [])

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <div className="min-h-screen bg-background pt-32 px-6 pb-20 overflow-hidden relative">
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
            >
                <h1 className="text-5xl font-bold text-white tracking-tight mb-3">
                    Welcome, {user?.name?.split(' ')[0] || 'Member'}
                </h1>
                <p className="text-muted-foreground text-xl">Manage your upcoming appointments and history.</p>
            </motion.div>
            <motion.div
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
            >
                <Link to="/book">
                    <Button size="lg" className="shadow-preview group">
                        <Plus className="mr-2 group-hover:rotate-90 transition-transform" size={20} />
                        Book Appointment
                    </Button>
                </Link>
            </motion.div>
        </header>

        <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="grid lg:grid-cols-12 gap-8"
        >
          {/* Main Content - Bento Grid */}
          <div className="lg:col-span-8 space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
                {/* Stats Card 1 */}
                <motion.div variants={item}>
                    <Card className="glass !p-8 h-full flex flex-col justify-between group hover:border-primary/20 transition-all">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                                <Calendar size={24} />
                            </div>
                            <span className="text-primary bg-primary/10 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">Active</span>
                        </div>
                        <div>
                            <p className="text-muted-foreground font-medium mb-1">Upcoming Sessions</p>
                            <h2 className="text-4xl font-bold text-white">{upcomingBookings.length}</h2>
                        </div>
                        <div className="mt-6 flex items-center gap-2 text-primary font-semibold text-sm cursor-pointer group-hover:gap-3 transition-all">
                            View all schedule <ArrowRight size={16} />
                        </div>
                    </Card>
                </motion.div>

                {/* Stats Card 2 */}
                <motion.div variants={item}>
                    <Card className="glass !p-8 h-full flex flex-col justify-between group hover:border-accent/20 transition-all">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
                                <ShieldCheck size={24} />
                            </div>
                            <span className="text-accent bg-accent/10 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">Verified</span>
                        </div>
                        <div>
                            <p className="text-muted-foreground font-medium mb-1">Account Type</p>
                            <h2 className="text-4xl font-bold text-white uppercase">{user?.role || 'Basic'}</h2>
                        </div>
                        <Link to="/profile" className="mt-6 flex items-center gap-2 text-accent font-semibold text-sm cursor-pointer group-hover:gap-3 transition-all">
                            Manage profile <ArrowRight size={16} />
                        </Link>
                    </Card>
                </motion.div>
            </div>

            {/* Upcoming List */}
            <motion.div variants={item} className="space-y-6">
                <div className="flex items-center justify-between px-2">
                    <h2 className="text-2xl font-bold text-white tracking-tight">Recent Schedule</h2>
                    <Link to="/my-bookings" className="text-sm text-primary font-semibold hover:underline">View History</Link>
                </div>

                {loading ? (
                    <div className="space-y-4">
                        {[1, 2].map(i => (
                            <div key={i} className="h-28 rounded-[2.5rem] bg-secondary/50 animate-pulse border border-border" />
                        ))}
                    </div>
                ) : upcomingBookings.length > 0 ? (
                    <div className="space-y-4">
                        {upcomingBookings.slice(0, 3).map((booking) => (
                            <AppointmentCard key={booking.id} appointment={booking} />
                        ))}
                    </div>
                ) : (
                    <Card className="bg-secondary/20 border-dashed border-border py-20 flex flex-col items-center text-center">
                        <div className="w-16 h-16 rounded-3xl bg-secondary/50 flex items-center justify-center text-muted-foreground/40 mb-6">
                            <Clock size={32} />
                        </div>
                        <p className="text-muted-foreground text-lg font-medium mb-6">No appointments found</p>
                        <Link to="/book">
                            <Button variant="secondary">Book Your First Session</Button>
                        </Link>
                    </Card>
                )}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <motion.div variants={item}>
                <Card className="premium-gradient !p-8 text-white relative overflow-hidden shadow-glow">
                    <div className="relative z-10">
                        <h3 className="text-2xl font-bold mb-3 tracking-tight">Need Help?</h3>
                        <p className="text-white/80 mb-8 leading-relaxed">
                            Our support team is available 24/7 to assist you with your bookings or any technical issues.
                        </p>
                        <Button variant="secondary" className="w-full bg-white text-primary border-none hover:bg-white/90">
                            Contact Support
                        </Button>
                    </div>
                    {/* Decorative element */}
                    <div className="absolute top-[-20%] right-[-20%] w-40 h-40 bg-white/10 rounded-full blur-2xl" />
                </Card>
            </motion.div>

            <motion.div variants={item}>
                <Card className="glass !p-8">
                    <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                        <TrendingUp className="text-primary" size={20} />
                        Your Activity
                    </h4>
                    <div className="space-y-6">
                        {[
                            { label: 'Booking Success Rate', value: '98%' },
                            { label: 'Total Hours Scheduled', value: '12h' },
                            { label: 'Platform Loyalty', value: '2 months' }
                        ].map((stat, i) => (
                            <div key={i} className="flex justify-between items-center">
                                <span className="text-muted-foreground text-sm">{stat.label}</span>
                                <span className="text-white font-bold">{stat.value}</span>
                            </div>
                        ))}
                    </div>
                    <hr className="border-border my-6" />
                    <p className="text-[10px] text-muted-foreground/60 uppercase tracking-widest text-center font-bold">
                        Calculated based on last 30 days
                    </p>
                </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
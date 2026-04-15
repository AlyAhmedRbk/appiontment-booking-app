import { useState, useEffect } from 'react'
import AppointmentCard from '../components/AppointmentCard'
import { appointmentAPI } from '../services/api'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter, CalendarDays, Inbox } from 'lucide-react'
import Input from '../components/ui/Input'
import Card from '../components/ui/Card'
import { cn } from '../utils/cn'

export default function MyBookings() {
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState<'all' | 'confirmed' | 'cancelled' | 'attended'>('all')

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await appointmentAPI.getMyBookings()
        setBookings(res.data)
      } catch (err) {
        toast.error("Failed to load your appointments")
      } finally {
        setLoading(false)
      }
    }
    fetchBookings()
  }, [])

  const handleCancel = async (id: number) => {
    if (!confirm("Are you sure you want to cancel this appointment?")) return
    try {
      await appointmentAPI.cancel(id)
      setBookings(bookings.map(b => b.id === id ? { ...b, status: 'cancelled' } : b))
      toast.success("Appointment cancelled successfully")
    } catch (err) {
      toast.error("Failed to cancel appointment")
    }
  }

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = b.date.toLowerCase().includes(search.toLowerCase()) || 
                          b.notes?.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = activeFilter === 'all' || b.status === activeFilter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="min-h-screen bg-background pt-32 px-6 pb-20 relative overflow-hidden">
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/5 rounded-full blur-[120px]" />

      <div className="max-w-5xl mx-auto relative z-10">
        <header className="mb-12">
            <motion.h1 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl font-bold text-white tracking-tight mb-4"
            >
                My Bookings
            </motion.h1>
            <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-muted-foreground text-xl"
            >
                View and manage your appointment history.
            </motion.p>
        </header>

        <Card className="glass !p-4 mb-10 flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input 
                    placeholder="Search by date or notes..." 
                    className="pl-14 bg-transparent border-none focus:ring-0 !py-3" 
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>
            <div className="h-8 w-[1px] bg-border hidden md:block" />
            <div className="flex bg-secondary/50 p-1 rounded-2xl w-full md:w-auto overflow-x-auto">
                {['all', 'confirmed', 'cancelled', 'attended'].map((filter) => (
                    <button
                        key={filter}
                        onClick={() => setActiveFilter(filter as any)}
                        className={cn(
                            "px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all shrink-0",
                            activeFilter === filter 
                                ? "bg-primary text-white shadow-glow" 
                                : "text-muted-foreground hover:text-white"
                        )}
                    >
                        {filter}
                    </button>
                ))}
            </div>
        </Card>

        {loading ? (
          <div className="space-y-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-32 rounded-[2.5rem] bg-secondary/50 animate-pulse border border-border" />
            ))}
          </div>
        ) : filteredBookings.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-32 text-center"
          >
            <div className="w-20 h-20 rounded-3xl bg-secondary/30 flex items-center justify-center text-muted-foreground/30 mb-8 border border-border">
                <Inbox size={40} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No bookings found</h3>
            <p className="text-muted-foreground max-w-sm">
                {search || activeFilter !== 'all' 
                    ? "We couldn't find any results matching your search or filters." 
                    : "You haven't made any appointments yet."}
            </p>
          </motion.div>
        ) : (
          <motion.div 
            layout
            className="space-y-6"
          >
            <AnimatePresence mode="popLayout">
                {filteredBookings.map(booking => (
                    <AppointmentCard 
                        key={booking.id} 
                        appointment={booking} 
                        onCancel={handleCancel} 
                    />
                ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  )
}
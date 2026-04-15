import { useState, useEffect } from 'react'
import { Shield, Users, Calendar, Search, Filter, Mail, Trash2, CheckCircle2, Clock, XCircle, MoreVertical } from 'lucide-react'
import { adminAPI } from '../services/api'
import { toast } from 'sonner'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../utils/cn'
import { format } from 'date-fns'

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState<any[]>([])
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'appointments' | 'users'>('appointments')
  const [search, setSearch] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const [apptsRes, usersRes] = await Promise.all([
          adminAPI.getAllAppointments(),
          adminAPI.getAllUsers()
        ])
        setAppointments(apptsRes.data)
        setUsers(usersRes.data)
      } catch (err) {
        toast.error("Failed to load administrative data")
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const filteredAppointments = appointments.filter(a => 
    a.user_name?.toLowerCase().includes(search.toLowerCase()) || 
    a.date.includes(search)
  )

  const filteredUsers = users.filter(u => 
    u.name?.toLowerCase().includes(search.toLowerCase()) || 
    u.email?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-background pt-32 px-6 pb-20 relative overflow-hidden">
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
            <div>
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-xs mb-4"
                >
                    <Shield size={16} />
                    Administrative Console
                </motion.div>
                <motion.h1 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl font-bold text-white tracking-tight"
                >
                    System Control
                </motion.h1>
            </div>

            <div className="flex gap-4">
               <Card className="glass !p-4 !px-6 flex flex-col items-center">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground mb-1 tracking-widest">Users</span>
                  <span className="text-2xl font-bold text-white">{users.length}</span>
               </Card>
               <Card className="glass !p-4 !px-6 flex flex-col items-center">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground mb-1 tracking-widest">Bookings</span>
                  <span className="text-2xl font-bold text-white">{appointments.length}</span>
               </Card>
            </div>
        </header>

        {/* Tabs & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">
            <div className="flex bg-secondary/50 p-1.5 rounded-[2rem] w-full md:w-auto ring-1 ring-white/5">
                {[
                    { id: 'appointments', label: 'Appointments', icon: Calendar },
                    { id: 'users', label: 'User Directory', icon: Users }
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={cn(
                            "flex items-center gap-2 px-8 py-3 rounded-[1.5rem] text-sm font-bold transition-all shrink-0",
                            activeTab === tab.id 
                                ? "bg-primary text-white shadow-glow" 
                                : "text-muted-foreground hover:text-white"
                        )}
                    >
                        <tab.icon size={18} />
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="relative w-full md:max-w-md">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input 
                    placeholder={`Search ${activeTab}...`} 
                    className="pl-14 bg-secondary/30" 
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>
        </div>

        {/* Content Table/List */}
        <Card className="glass !p-0 overflow-hidden ring-1 ring-white/10">
            {loading ? (
                <div className="p-20 flex flex-col items-center justify-center space-y-4">
                    <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                    <p className="text-muted-foreground font-medium">Synchronizing system data...</p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white/5 text-muted-foreground text-[10px] uppercase font-bold tracking-widest">
                                {activeTab === 'appointments' ? (
                                    <>
                                        <th className="px-8 py-5">User</th>
                                        <th className="px-8 py-5">Schedule</th>
                                        <th className="px-8 py-5">Status</th>
                                        <th className="px-8 py-5">Notes</th>
                                        <th className="px-8 py-5 text-right">Actions</th>
                                    </>
                                ) : (
                                    <>
                                        <th className="px-8 py-5">Name</th>
                                        <th className="px-8 py-5">Email Address</th>
                                        <th className="px-8 py-5">Role</th>
                                        <th className="px-8 py-5">Member Since</th>
                                        <th className="px-8 py-5 text-right">Actions</th>
                                    </>
                                )}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="popLayout">
                                {activeTab === 'appointments' ? (
                                    filteredAppointments.map((appt, i) => (
                                        <motion.tr 
                                            key={appt.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.03 }}
                                            className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                                        >
                                            <td className="px-8 py-6 font-bold text-white">{appt.user_name}</td>
                                            <td className="px-8 py-6">
                                                <div className="flex flex-col">
                                                    <span className="text-white font-medium">{format(new Date(appt.date), 'MMM d, yyyy')}</span>
                                                    <span className="text-muted-foreground text-xs">{appt.start_time.substring(0,5)} — {appt.end_time.substring(0,5)}</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className={cn(
                                                    "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                                                    appt.status === 'confirmed' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-red-500/10 text-red-400 border-red-500/20"
                                                )}>
                                                    {appt.status}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6 text-muted-foreground text-sm max-w-xs truncate">
                                                {appt.notes || '--'}
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <button className="p-2 text-muted-foreground hover:text-white transition-all">
                                                    <MoreVertical size={20} />
                                                </button>
                                            </td>
                                        </motion.tr>
                                    ))
                                ) : (
                                    filteredUsers.map((user, i) => (
                                        <motion.tr 
                                            key={user.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.03 }}
                                            className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                                        >
                                            <td className="px-8 py-6 font-bold text-white">{user.name}</td>
                                            <td className="px-8 py-6 text-muted-foreground">{user.email}</td>
                                            <td className="px-8 py-6">
                                                <span className={cn(
                                                    "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                                                    user.role === 'admin' ? "bg-primary/10 text-primary border-primary/20" : "bg-white/5 text-muted-foreground border-white/10"
                                                )}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6 text-muted-foreground text-sm">Recently</td>
                                            <td className="px-8 py-6 text-right">
                                                <button className="p-2 text-red-400 hover:text-red-300 transition-all">
                                                    <Trash2 size={20} />
                                                </button>
                                            </td>
                                        </motion.tr>
                                    ))
                                )}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
            )}
        </Card>
      </div>
    </div>
  )
}
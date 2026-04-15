import { Calendar, Clock, MoreVertical, XCircle, CheckCircle2, History } from 'lucide-react'
import Button from './ui/Button'
import Card from './ui/Card'
import { cn } from '../utils/cn'
import { format } from 'date-fns'
import { motion } from 'framer-motion'

interface Appointment {
  id: number
  date: string
  start_time: string
  end_time: string
  status: 'booked' | 'confirmed' | 'cancelled' | 'attended'
  notes?: string
}

export default function AppointmentCard({ appointment, onCancel }: { 
  appointment: Appointment 
  onCancel?: (id: number) => void 
}) {
  const statusStyles = {
    booked: "bg-primary/10 text-primary border-primary/20",
    confirmed: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    cancelled: "bg-red-500/10 text-red-400 border-red-500/20",
    attended: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
  }

  const StatusIcon = {
    booked: Clock,
    confirmed: CheckCircle2,
    cancelled: XCircle,
    attended: History
  }[appointment.status]

  return (
    <motion.div
        whileHover={{ y: -4 }}
        className="group"
    >
        <Card className="glass relative overflow-hidden transition-all group-hover:border-primary/30 !p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-5">
                    <div className={cn(
                        "w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border",
                        statusStyles[appointment.status]
                    )}>
                        <Calendar size={28} />
                    </div>
                    
                    <div className="space-y-1">
                        <div className="flex items-center gap-3">
                            <h3 className="text-xl font-bold text-white tracking-tight">
                                {format(new Date(appointment.date), 'MMM d, yyyy')}
                            </h3>
                            <span className={cn(
                                "flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                                statusStyles[appointment.status]
                            )}>
                                <StatusIcon size={12} />
                                {appointment.status}
                            </span>
                        </div>
                        <div className="flex items-center gap-4 text-muted-foreground font-medium">
                            <div className="flex items-center gap-1.5">
                                <Clock size={16} className="text-primary/60" />
                                <span>{appointment.start_time.substring(0, 5)} — {appointment.end_time.substring(0, 5)}</span>
                            </div>
                        </div>
                        {appointment.notes && (
                            <p className="text-sm text-muted-foreground/80 italic mt-2 line-clamp-1">
                                "{appointment.notes}"
                            </p>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {onCancel && (appointment.status === 'confirmed' || appointment.status === 'booked') && (
                        <Button 
                            variant="outline" 
                            size="sm"
                            className="rounded-xl border-red-500/20 text-red-400 hover:bg-red-500/10 hover:border-red-500/40"
                            onClick={() => onCancel(appointment.id)}
                        >
                            <XCircle size={16} className="mr-2" />
                            Cancel
                        </Button>
                    )}
                    <button className="p-2 text-muted-foreground hover:text-white hover:bg-white/5 rounded-xl transition-all">
                        <MoreVertical size={20} />
                    </button>
                </div>
            </div>
            
            {/* Subtle background glow */}
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
        </Card>
    </motion.div>
  )
}
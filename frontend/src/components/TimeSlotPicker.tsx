import { format } from 'date-fns'
import { motion } from 'framer-motion'
import { cn } from '../utils/cn'
import { Clock, CheckCircle2 } from 'lucide-react'

interface TimeSlot {
  id: number
  start_time: string
  end_time: string
}

interface Props {
  slots: TimeSlot[]
  selectedSlot: number | null
  onSelect: (id: number) => void
}

export default function TimeSlotPicker({ slots, selectedSlot, onSelect }: Props) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  }

  const item = {
    hidden: { opacity: 0, scale: 0.9, y: 10 },
    show: { opacity: 1, scale: 1, y: 0 }
  }

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
    >
      {slots.length === 0 ? (
        <div className="col-span-full py-20 px-6 rounded-[2.5rem] bg-secondary/30 border border-dashed border-border flex flex-col items-center text-center">
            <Clock className="w-12 h-12 text-muted-foreground/40 mb-4" />
            <p className="text-muted-foreground text-lg">No slots available for this date</p>
            <p className="text-muted-foreground/60 text-sm mt-1">Please try selecting another day.</p>
        </div>
      ) : (
        slots.map(slot => (
          <motion.button
            key={slot.id}
            variants={item}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(slot.id)}
            className={cn(
              "group relative p-6 rounded-3xl border transition-all text-left flex items-center justify-between overflow-hidden",
              selectedSlot === slot.id 
                ? "border-primary bg-primary/10 shadow-glow" 
                : "border-border bg-secondary/50 hover:border-white/20 hover:bg-white/5"
            )}
          >
            {selectedSlot === slot.id && (
                <div className="absolute top-0 right-0 p-3">
                    <CheckCircle2 size={18} className="text-primary" />
                </div>
            )}
            
            <div className="flex flex-col">
                <span className={cn(
                    "text-xs font-bold uppercase tracking-widest mb-1 transition-colors",
                    selectedSlot === slot.id ? "text-primary" : "text-muted-foreground/60 group-hover:text-muted-foreground"
                )}>
                    Start Time
                </span>
                <span className="text-2xl font-bold text-white tracking-tight">
                    {slot.start_time.substring(0, 5)}
                </span>
            </div>

            <div className="h-8 w-[1px] bg-border group-hover:bg-white/10 mx-2" />

             <div className="flex flex-col items-end">
                <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60 mb-1">
                    End Time
                </span>
                <span className="text-lg font-semibold text-white/60">
                    {slot.end_time.substring(0, 5)}
                </span>
            </div>
          </motion.button>
        ))
      )}
    </motion.div>
  )
}
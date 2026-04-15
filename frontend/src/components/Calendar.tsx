import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { format, addMonths, subMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, isToday } from 'date-fns'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../utils/cn'

interface CalendarProps {
  selectedDate: Date
  onDateSelect: (date: Date) => void
}

export default function Calendar({ selectedDate, onDateSelect }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date(selectedDate))

  const handleMonthChange = (offset: number) => {
    setCurrentMonth(prev => offset > 0 ? addMonths(prev, 1) : subMonths(prev, 1))
  }

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(monthStart)
  const startDate = startOfWeek(monthStart)
  const endDate = endOfWeek(monthEnd)

  const calendarDays = eachDayOfInterval({
    start: startDate,
    end: endDate,
  })

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <div className="bg-secondary/50 border border-border rounded-[2.5rem] p-8 shadow-premium glass h-fit">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-2xl font-bold text-white tracking-tight">
            {format(currentMonth, 'MMMM')}
          </h3>
          <p className="text-muted-foreground text-sm font-medium">
            {format(currentMonth, 'yyyy')}
          </p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => handleMonthChange(-1)} 
            className="p-3 hover:bg-white/5 rounded-2xl text-muted-foreground hover:text-white transition-all ring-1 ring-white/10"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={() => handleMonthChange(1)} 
            className="p-3 hover:bg-white/5 rounded-2xl text-muted-foreground hover:text-white transition-all ring-1 ring-white/10"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center mb-4">
        {weekDays.map(day => (
          <div key={day} className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground/60 py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((day, i) => {
          const isSelected = isSameDay(day, selectedDate)
          const isCurrentMonth = isSameMonth(day, monthStart)
          const isDayToday = isToday(day)

          return (
            <motion.button
              key={day.toString()}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onDateSelect(day)}
              className={cn(
                "h-12 w-full flex items-center justify-center rounded-xl text-sm font-semibold transition-all relative overflow-hidden",
                isSelected 
                  ? "bg-primary text-white shadow-glow z-10" 
                  : isCurrentMonth 
                    ? "text-white hover:bg-white/5" 
                    : "text-muted-foreground/30 hover:text-muted-foreground",
                isDayToday && !isSelected && "ring-1 ring-primary/50 text-primary"
              )}
            >
              {format(day, 'd')}
              {isDayToday && !isSelected && (
                <div className="absolute bottom-1 w-1 h-1 bg-primary rounded-full" />
              )}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
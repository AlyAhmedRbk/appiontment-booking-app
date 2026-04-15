import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Calendar from '../components/Calendar'
import TimeSlotPicker from '../components/TimeSlotPicker'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import { format } from 'date-fns'
import { availabilityAPI, appointmentAPI } from '../services/api'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, CalendarDays, Clock, CheckCircle2, Info } from 'lucide-react'
import { cn } from '../utils/cn'

export default function BookAppointment() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [slots, setSlots] = useState<any[]>([])
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null)
  const [notes, setNotes] = useState('')
  const [step, setStep] = useState(1)
  const [loadingSlots, setLoadingSlots] = useState(false)
  const [bookingLoading, setBookingLoading] = useState(false)

  const navigate = useNavigate()

  // Fetch available slots
  useEffect(() => {
    const fetchSlots = async () => {
      setLoadingSlots(true)
      try {
        const formattedDate = format(selectedDate, 'yyyy-MM-dd')
        const res = await availabilityAPI.getAvailableSlots(formattedDate)
        setSlots(res.data)
        setSelectedSlot(null) // Reset selection when date changes
      } catch (err) {
        toast.error("Failed to load availability")
      } finally {
        setLoadingSlots(false)
      }
    }
    fetchSlots()
  }, [selectedDate])

  const handleBook = async () => {
    if (!selectedSlot) return
    setBookingLoading(true)
    try {
      await appointmentAPI.book({ slot_id: selectedSlot, notes })
      toast.success("Appointment booked successfully!")
      navigate('/my-bookings')
    } catch (err: any) {
      toast.error(err.response?.data?.error || "Booking failed")
    }
    setBookingLoading(false)
  }

  const selectedSlotData = slots.find(s => s.id === selectedSlot)

  return (
    <div className="min-h-screen bg-background pt-32 px-6 pb-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[20%] right-[-10%] w-[30%] h-[30%] bg-primary/10 rounded-full blur-[100px]" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <header className="mb-12">
            <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-xs mb-4"
            >
                <div className="w-8 h-[2px] bg-primary" />
                Booking Wizard
            </motion.div>
            <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl font-bold text-white tracking-tight mb-4"
            >
                Reserve your spot
            </motion.h1>
            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-muted-foreground text-xl max-w-2xl"
            >
                Select a date and time that works best for you. We'll send a confirmation email immediately.
            </motion.p>
        </header>

        {/* Progress Tracker */}
        <div className="flex items-center gap-4 mb-12">
            {[1, 2].map((i) => (
                <div key={i} className="flex items-center gap-4">
                    <div className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all",
                        step >= i ? "bg-primary text-white shadow-glow" : "bg-secondary text-muted-foreground"
                    )}>
                        {step > i ? <CheckCircle2 size={20} /> : i}
                    </div>
                    {i === 1 && (
                        <div className={cn(
                            "w-20 h-[2px] rounded-full transition-all",
                            step > 1 ? "bg-primary" : "bg-secondary"
                        )} />
                    )}
                </div>
            ))}
        </div>

        <div className="grid lg:grid-cols-[1fr,400px] gap-12">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-12"
              >
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 text-white mb-2">
                        <CalendarDays className="text-primary" size={24} />
                        <h3 className="text-xl font-semibold">1. Pick a date</h3>
                    </div>
                    <Calendar selectedDate={selectedDate} onDateSelect={setSelectedDate} />
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center gap-3 text-white mb-2">
                        <Clock className="text-primary" size={24} />
                        <h3 className="text-xl font-semibold">2. Select a time</h3>
                    </div>
                    {loadingSlots ? (
                        <div className="grid grid-cols-2 gap-4">
                            {[1,2,3,4].map(i => (
                                <div key={i} className="h-24 rounded-3xl bg-secondary/50 animate-pulse border border-border" />
                            ))}
                        </div>
                    ) : (
                      <TimeSlotPicker 
                        slots={slots} 
                        selectedSlot={selectedSlot} 
                        onSelect={setSelectedSlot} 
                      />
                    )}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <Card className="glass !p-10">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                            <Info size={24} />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-white">Final Details</h3>
                            <p className="text-muted-foreground">Is there anything we should know?</p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground ml-1">Additional Notes (Optional)</label>
                            <textarea 
                                className="w-full h-40 bg-input/50 border border-border focus:border-primary/50 focus:ring-4 focus:ring-primary/10 rounded-2xl p-6 text-foreground placeholder:text-muted-foreground outline-none transition-all resize-none" 
                                placeholder="E.g. I have some specific requirements for our meeting..." 
                                value={notes} 
                                onChange={e => setNotes(e.target.value)} 
                            />
                        </div>

                        <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20 flex gap-4 items-start">
                            <CheckCircle2 className="text-primary shrink-0" size={20} />
                            <p className="text-sm text-primary/80 leading-relaxed">
                                You are booking for <strong>{format(selectedDate, 'MMMM d, yyyy')}</strong> at <strong>{selectedSlotData?.start_time.substring(0, 5)}</strong>. 
                                We'll hold this slot for 10 minutes while you complete this form.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-4 mt-12">
                        <Button variant="outline" size="lg" onClick={() => setStep(1)} className="flex-1">
                            <ArrowLeft className="mr-2" size={18} /> Back
                        </Button>
                        <Button onClick={handleBook} size="lg" isLoading={bookingLoading} className="flex-1">
                            Confirm Appointment
                        </Button>
                    </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Sidebar / Summary */}
          <div className="space-y-6">
            <Card className="bg-secondary/40 border-border p-8 sticky top-32">
                <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                    <CheckCircle2 className="text-primary" size={20} />
                    Booking Summary
                </h4>
                
                <div className="space-y-4">
                    <div className="flex justify-between items-center py-3 border-b border-border">
                        <span className="text-muted-foreground">Date</span>
                        <span className="text-white font-medium">{format(selectedDate, 'MMM d, yyyy')}</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-border">
                        <span className="text-muted-foreground">Time</span>
                        <span className="text-white font-medium">
                            {selectedSlot ? selectedSlotData?.start_time.substring(0, 5) : 'Not selected'}
                        </span>
                    </div>
                    <div className="flex justify-between items-center py-3">
                        <span className="text-muted-foreground">Duration</span>
                        <span className="text-white font-medium">60 minutes</span>
                    </div>
                </div>

                {step === 1 && (
                    <Button 
                        onClick={() => setStep(2)} 
                        disabled={!selectedSlot} 
                        className="w-full mt-8"
                        size="lg"
                    >
                        Next Step <ArrowRight className="ml-2" size={18} />
                    </Button>
                )}
            </Card>

            <div className="p-6 rounded-3xl bg-secondary/20 border border-border text-xs text-muted-foreground text-center">
                Need to reschedule? You can do it up to 24 hours before your appointment.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
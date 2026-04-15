import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '../components/ui/Button'
import { Calendar, Clock, Shield, ArrowRight, CheckCircle, Star, Users, Zap } from 'lucide-react'
import { cn } from '../utils/cn'

export default function Home() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  }

  return (
    <div className="bg-background min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-6">
        {/* Background Accents */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] pointer-events-none overflow-hidden">
            <div className="absolute top-[-10%] left-[10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[140px]" />
            <div className="absolute top-[20%] right-[10%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[140px]" />
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 text-xs font-bold uppercase tracking-widest mb-10 shadow-premium backdrop-blur-md"
          >
            <Zap size={14} className="text-primary fill-primary" />
            <span>The Future of Scheduling is Here</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-7xl md:text-8xl font-bold text-white tracking-tighter mb-8 leading-[1.05]"
          >
            Scheduling <span className="text-gradient">reimagined</span><br />for the modern world.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Bookly helps you manage your time without the back-and-forth. 
            Beautiful, fast, and built for individuals and teams who care about experience.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link to="/register">
                <Button size="lg" className="h-16 px-10 text-lg shadow-glow">
                    Start Booking Free <ArrowRight className="ml-2" size={20} />
                </Button>
            </Link>
            <Link to="/login">
                <Button variant="outline" size="lg" className="h-16 px-10 text-lg border-white/10 hover:bg-white/5">
                    View Demo
                </Button>
            </Link>
          </motion.div>

          {/* Social Proof */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-24 pt-12 border-t border-white/5 flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-700"
          >
            {['Vercel', 'Linear', 'OpenAI', 'Slack', 'Discord'].map(brand => (
                <span key={brand} className="text-2xl font-black text-white tracking-tighter">{brand}</span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">Designed for perfection</h2>
                <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
                    Every detail of Bookly has been polished to provide the smoothest experience possible.
                </p>
            </div>

            <motion.div 
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="grid md:grid-cols-3 gap-8"
            >
                {[
                    {
                        title: "Real-time Availability",
                        desc: "Your slots are updated in milliseconds, ensuring no double bookings ever.",
                        icon: Clock,
                        color: "text-primary"
                    },
                    {
                        title: "Premium Experience",
                        desc: "A stunning interface that reflects the quality of your brand to your clients.",
                        icon: Star,
                        color: "text-accent"
                    },
                    {
                        title: "Security & Role Base",
                        desc: "Robust JWT authentication with clear admin and user role distinctions.",
                        icon: Shield,
                        color: "text-emerald-400"
                    }
                ].map((feature, i) => (
                    <motion.div key={i} variants={item}>
                        <div className="group bg-secondary/30 border border-border p-10 rounded-[2.5rem] hover:bg-secondary/50 transition-all hover:border-white/20 h-full">
                            <div className={cn("w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-premium", feature.color)}>
                                <feature.icon size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {feature.desc}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
            <div className="premium-gradient rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-glow">
                <div className="relative z-10">
                    <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-8">Ready to streamline your<br />workflow?</h2>
                    <p className="text-white/80 text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
                        Join over 10,000 users who have switched to Bookly for their appointment management needs.
                    </p>
                    <Link to="/register">
                        <Button variant="secondary" size="lg" className="bg-white text-primary border-none hover:bg-white/90 h-16 px-12 text-lg">
                            Get Started for Free
                        </Button>
                    </Link>
                </div>
                
                {/* Decorative blobs */}
                <div className="absolute top-[-20%] left-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-[-20%] right-[-10%] w-64 h-64 bg-black/10 rounded-full blur-3xl animate-pulse" />
            </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 premium-gradient rounded-lg flex items-center justify-center text-white font-bold">B</div>
                <span className="text-xl font-bold text-white tracking-tighter">bookly</span>
            </div>
            
            <div className="flex gap-8 text-sm text-muted-foreground font-medium">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Twitter</a>
                <a href="#" className="hover:text-white transition-colors">Changelog</a>
            </div>
            
            <p className="text-sm text-muted-foreground/60">
                © 2026 Bookly. All rights reserved.
            </p>
        </div>
      </footer>
    </div>
  )
}
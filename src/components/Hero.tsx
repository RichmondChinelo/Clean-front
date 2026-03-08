import { motion } from 'framer-motion';
import heroVideo from '@/assets/hero-video.mp4';

const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    {/* Video Background */}
    <video
      autoPlay
      muted
      loop
      playsInline
      className="absolute inset-0 w-full h-full object-cover"
    >
      <source src={heroVideo} type="video/mp4" />
    </video>

    {/* Overlay */}
    <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />

    {/* Content */}
    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-accent font-body text-sm md:text-base uppercase tracking-[0.3em] mb-6"
      >
        Ultra-Premium Cleaning Services
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
      >
        <span className="text-foreground">Immaculate Spaces,</span>
        <br />
        <span className="text-gradient">Effortless Luxury</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light"
      >
        Where meticulous attention meets world-class service. Experience the pinnacle of cleanliness for your home and office.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <a
          href="#booking"
          className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-lg hover:bg-sapphire-light transition-all duration-300 sapphire-glow"
        >
          Schedule a Cleaning
        </a>
        <a
          href="#services"
          className="px-8 py-4 rounded-full border border-border text-foreground font-semibold text-lg hover:bg-secondary transition-all duration-300"
        >
          Our Services
        </a>
      </motion.div>
    </div>
  </section>
);

export default Hero;
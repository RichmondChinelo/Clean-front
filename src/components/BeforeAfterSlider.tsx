import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import beforeImg from '@/assets/before.jpg';
import afterImg from '@/assets/after.jpg';

const BeforeAfterSlider = () => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  };

  return (
    <section id="before-after" className="section-padding" ref={sectionRef}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-accent text-sm uppercase tracking-[0.25em] mb-3 font-medium">See The Difference</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">Before & After</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          ref={containerRef}
          className="relative rounded-2xl overflow-hidden aspect-video cursor-col-resize select-none sapphire-glow"
          onMouseMove={e => handleMove(e.clientX)}
          onTouchMove={e => handleMove(e.touches[0].clientX)}
        >
          {/* After (background) */}
          <img src={afterImg} alt="After cleaning" className="absolute inset-0 w-full h-full object-cover" />

          {/* Before (clipped) */}
          <div className="absolute inset-0 overflow-hidden" style={{ width: `${position}%` }}>
            <img src={beforeImg} alt="Before cleaning" className="absolute inset-0 w-full h-full object-cover" style={{ minWidth: containerRef.current?.offsetWidth }} />
          </div>

          {/* Divider line */}
          <div className="absolute top-0 bottom-0 w-0.5 bg-foreground/80" style={{ left: `${position}%` }}>
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground text-xs font-bold">↔</span>
            </div>
          </div>

          {/* Labels */}
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full glass text-xs font-semibold text-foreground">Before</div>
          <div className="absolute top-4 right-4 px-3 py-1 rounded-full glass text-xs font-semibold text-foreground">After</div>
        </motion.div>
      </div>
    </section>
  );
};

export default BeforeAfterSlider;
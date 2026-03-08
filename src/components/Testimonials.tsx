import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  { name: 'Victoria Sterling', role: 'CEO, Sterling Properties', text: "Dust Buster's Home LLC transformed our office space beyond recognition. Their attention to detail is simply extraordinary — every surface gleams with perfection.", rating: 5 },
  { name: 'James Harrington', role: 'Homeowner, Upper East Side', text: "After trying countless services, Dust Buster's Home LLC is the only one that meets my exacting standards. The team is professional, discreet, and incredibly thorough.", rating: 5 },
  { name: 'Sophia Chen', role: 'Interior Designer', text: "I recommend Dust Buster's Home LLC to all my high-end clients. They understand luxury finishes and treat every material with the respect it deserves. Phenomenal service.", rating: 5 },
  { name: 'Marcus Wellington', role: 'Hotel Manager', text: "We partnered with Dust Buster's Home LLC for our boutique hotel, and guest satisfaction scores have reached an all-time high. Their consistency is remarkable.", rating: 5 },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const prev = () => setCurrent(c => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent(c => (c === testimonials.length - 1 ? 0 : c + 1));
  const t = testimonials[current];

  return (
    <section id="testimonials" className="section-padding" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-accent text-sm uppercase tracking-[0.25em] mb-3 font-medium">Client Experiences</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">Testimonials</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-3xl p-8 md:p-12 text-center relative"
        >
          <Quote className="w-10 h-10 text-primary/30 mx-auto mb-6" />

          <div className="flex justify-center gap-1 mb-6">
            {Array.from({ length: t.rating }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-accent text-accent" />
            ))}
          </div>

          <p className="text-foreground text-lg md:text-xl leading-relaxed mb-8 font-light italic max-w-2xl mx-auto">
            "{t.text}"
          </p>

          <p className="font-heading text-lg font-semibold text-foreground">{t.name}</p>
          <p className="text-muted-foreground text-sm">{t.role}</p>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <button onClick={prev} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary transition-colors">
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? 'bg-primary w-6' : 'bg-muted-foreground/30'}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary transition-colors">
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
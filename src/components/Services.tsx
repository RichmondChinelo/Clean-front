import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Home, Building2, SprayCan, Sofa, Sparkles, Warehouse } from 'lucide-react';

const services = [
  { icon: Home, title: 'Residential Deep Clean', desc: 'Comprehensive cleaning for every corner of your home, using eco-friendly premium products.' },
  { icon: Building2, title: 'Commercial & Office', desc: 'Professional cleaning solutions tailored for corporate spaces and business environments.' },
  { icon: SprayCan, title: 'Post-Construction', desc: 'Thorough removal of dust, debris, and residue after renovation or construction projects.' },
  { icon: Sofa, title: 'Upholstery & Carpet', desc: 'Expert deep cleaning for fabrics, carpets, and upholstery using advanced extraction methods.' },
  { icon: Sparkles, title: 'Premium Sanitization', desc: 'Hospital-grade disinfection services for a germ-free, pristine environment.' },
  { icon: Warehouse, title: 'Move-In / Move-Out', desc: 'Complete cleaning for seamless property transitions, leaving spaces spotless.' },
];

const Services = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" className="section-padding" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-accent text-sm uppercase tracking-[0.25em] mb-3 font-medium">What We Offer</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">Premium Services</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Tailored cleaning solutions crafted to exceed the highest standards of luxury living.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-8 group hover:sapphire-glow transition-all duration-500 cursor-default"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <s.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-3">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
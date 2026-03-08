import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import galleryKitchen from '@/assets/gallery-kitchen.jpg';
import galleryBathroom from '@/assets/gallery-bathroom.jpg';
import galleryLiving from '@/assets/gallery-living.jpg';
import galleryOffice from '@/assets/gallery-office.jpg';

const categories = ['All', 'Kitchen', 'Bathroom', 'Living Room', 'Office'];

const images = [
  { src: galleryKitchen, category: 'Kitchen', title: 'Luxury Kitchen' },
  { src: galleryBathroom, category: 'Bathroom', title: 'Marble Bathroom' },
  { src: galleryLiving, category: 'Living Room', title: 'Elegant Living Room' },
  { src: galleryOffice, category: 'Office', title: 'Modern Office' },
];

const Gallery = () => {
  const [filter, setFilter] = useState('All');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const filtered = filter === 'All' ? images : images.filter(img => img.category === filter);

  return (
    <section id="gallery" className="section-padding" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-accent text-sm uppercase tracking-[0.25em] mb-3 font-medium">Our Portfolio</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">Stunning Results</h2>
        </motion.div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-muted'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map(img => (
              <motion.div
                key={img.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative group overflow-hidden rounded-2xl aspect-square"
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
                  <div>
                    <p className="text-accent text-xs uppercase tracking-wider">{img.category}</p>
                    <p className="text-foreground font-heading text-lg font-semibold">{img.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
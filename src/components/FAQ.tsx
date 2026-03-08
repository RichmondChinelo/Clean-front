import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  { q: 'What areas do you serve?', a: 'We serve the entire metropolitan area and surrounding suburbs within a 50-mile radius. For locations further out, please contact us for a custom quote.' },
  { q: 'Are your cleaning products eco-friendly?', a: 'Absolutely. We use only premium, eco-certified cleaning products that are safe for families, pets, and the environment — without compromising on results.' },
  { q: 'How do I prepare for a cleaning session?', a: 'Simply ensure access to the areas needing cleaning. Our team brings all equipment and supplies. We recommend securing valuables and personal items beforehand.' },
  { q: 'What is your cancellation policy?', a: 'We offer free cancellation up to 24 hours before your scheduled appointment. Cancellations within 24 hours may incur a 50% service fee.' },
  { q: 'Do you offer recurring cleaning packages?', a: 'Yes! We offer weekly, bi-weekly, and monthly packages at discounted rates. Contact us for a tailored plan that suits your schedule and budget.' },
  { q: 'Are your staff vetted and insured?', a: 'Every team member undergoes thorough background checks, extensive training, and is fully bonded and insured for your peace of mind.' },
];

const FAQ = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="faq" className="section-padding" ref={ref}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-accent text-sm uppercase tracking-[0.25em] mb-3 font-medium">Got Questions?</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">FAQ</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="glass rounded-xl px-6 border-0"
              >
                <AccordionTrigger className="text-foreground font-heading text-base md:text-lg hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
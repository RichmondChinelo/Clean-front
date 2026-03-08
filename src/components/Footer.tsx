import { Sparkles, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => (
  <footer className="bg-[hsl(215,75%,20%)] text-white/90">
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-[hsl(42,78%,55%)]" />
            <span className="font-heading text-xl font-bold text-white">Dust Buster's Home LLC</span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed">
            Ultra-premium cleaning services for discerning clients who demand nothing less than perfection.
          </p>
        </div>

        <div>
          <h4 className="font-heading text-lg font-semibold text-white mb-4">Quick Links</h4>
          <div className="space-y-2">
            {['Services', 'Gallery', 'Testimonials', 'FAQ', 'Book Now'].map(link => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(' ', '-').replace('book-now', 'booking')}`}
                className="block text-white/60 text-sm hover:text-white transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-heading text-lg font-semibold text-white mb-4">Contact</h4>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-white/60 text-sm">
              <Phone className="w-4 h-4 text-[hsl(42,78%,55%)]" />
              +1 (555) 123-4567
            </div>
            <div className="flex items-center gap-3 text-white/60 text-sm">
              <Mail className="w-4 h-4 text-[hsl(42,78%,55%)]" />
              hello@DustBustersHomeLLC.com
            </div>
            <div className="flex items-center gap-3 text-white/60 text-sm">
              <MapPin className="w-4 h-4 text-[hsl(42,78%,55%)]" />
              123 Luxury Avenue, New York
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-white/40 text-sm">© {new Date().getFullYear()} Dust Buster's Home LLC. All rights reserved.</p>
        <a href="/admin" className="text-white/30 text-xs hover:text-white/60 transition-colors">Admin</a>
      </div>
    </div>
  </footer>
);

export default Footer;
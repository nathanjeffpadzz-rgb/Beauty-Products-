import { Instagram, Twitter, Youtube, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-mocha text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand Col */}
          <div className="flex flex-col gap-8">
            <a href="/" className="font-serif italic text-4xl text-white font-semibold tracking-tighter">
              Lumina
            </a>
            <p className="text-white/50 text-sm leading-relaxed font-light">
              We create high-performance skincare that works as hard as you do. Scientifically curated rituals for your best skin yet.
            </p>
            <div className="flex gap-6 text-gold">
              <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Youtube size={20} /></a>
            </div>
            
            <div className="mt-8">
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/30">As Seen In</span>
              <div className="flex flex-wrap gap-6 mt-4 grayscale opacity-30 invert">
                 <span className="font-serif italic font-bold text-xl">VOGUE</span>
                 <span className="font-serif italic font-bold text-xl">allure</span>
                 <span className="font-serif italic font-bold text-xl">Bazaar</span>
              </div>
            </div>
          </div>

          {/* Shop Col */}
          <div className="flex flex-col gap-8">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-gold">The Shop</h4>
            <ul className="flex flex-col gap-4 text-sm font-light text-white/60">
              <li><a href="#" className="hover:text-gold transition-colors">All Products</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Bestsellers</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Serums & Treatments</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Moisturizers</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Sun Protection</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Clinical Bundles</a></li>
            </ul>
          </div>

          {/* Help Col */}
          <div className="flex flex-col gap-8">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-gold">Experience</h4>
            <ul className="flex flex-col gap-4 text-sm font-light text-white/60">
              <li><a href="#" className="hover:text-gold transition-colors">Free Skin Quiz</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Ingredients Dictionary</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Track My Order</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Skin Concierge</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Sustainability</a></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="flex flex-col gap-8">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-gold">Contact</h4>
            <div className="flex flex-col gap-6">
               <div className="group cursor-pointer">
                  <div className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-1">WhatsApp Us</div>
                  <div className="text-lg font-serif italic text-white group-hover:text-gold transition-colors">+63 917 123 4567</div>
               </div>
               <div className="group cursor-pointer">
                  <div className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-1">Email Concierge</div>
                  <div className="text-lg font-serif italic text-white group-hover:text-gold transition-colors">hello@luminabeauty.com</div>
               </div>
               <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-rose hover:text-white transition-colors group">
                  Live Chat Now <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
               </button>
            </div>
            
            <div className="mt-8 bg-white/5 p-4 rounded-xl border border-white/10">
               <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Experts Online
               </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] uppercase tracking-[0.2em] font-bold text-white/20">
          <div>© 2026 Lumina Beauty Science Ltd.</div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white/50 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/50 transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white/50 transition-colors">Cookie Settings</a>
          </div>
          <div className="flex items-center gap-2">
             <span className="text-green-500/50">🌿</span> Carbon Neutral Shipping
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useState, useEffect } from 'react';
import { ShoppingCart, Search, Heart, User, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navigation({ onCartOpen }: { onCartOpen: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAnnouncementVisible, setIsAnnouncementVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50">
      <AnimatePresence>
        {isAnnouncementVisible && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-rose text-white text-xs py-2 px-4 flex justify-between items-center relative"
          >
            <div className="w-full text-center font-medium tracking-wide">
              ✨ Free Shipping on Orders Over $60 | Use Code GLOW15 for 15% Off
            </div>
            <button 
              onClick={() => setIsAnnouncementVisible(false)}
              className="p-1 hover:opacity-70 transition-opacity absolute right-4"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`transition-all duration-500 py-4 px-6 md:px-12 flex justify-between items-center ${
        isScrolled ? 'bg-white shadow-soft py-3' : 'bg-transparent'
      }`}>
        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-mocha"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={24} />
        </button>

        {/* Logo */}
        <div className="flex-1 md:flex-none">
          <a href="/" className="font-serif italic text-2xl md:text-3xl text-mocha font-semibold tracking-tighter">
            Lumina Beauty
          </a>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10 text-sm font-medium uppercase tracking-widest text-mocha/80">
          <a href="#shop" className="hover:text-rose transition-colors">Shop</a>
          <a href="#routines" className="hover:text-rose transition-colors">Routines</a>
          <a href="#ingredients" className="hover:text-rose transition-colors">Ingredients</a>
          <a href="#about" className="hover:text-rose transition-colors">About</a>
          <a href="#reviews" className="hover:text-rose transition-colors">Reviews</a>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-5 md:gap-8 text-mocha">
          <button className="hidden sm:block hover:text-rose transition-colors">
            <Search size={22} strokeWidth={1.5} />
          </button>
          <button className="hidden sm:block hover:text-rose transition-colors">
            <Heart size={22} strokeWidth={1.5} />
          </button>
          <button className="hover:text-rose transition-colors">
            <User size={22} strokeWidth={1.5} />
          </button>
          <button 
            onClick={onCartOpen}
            className="hover:text-rose transition-colors relative"
          >
            <ShoppingCart size={22} strokeWidth={1.5} />
            <span className="absolute -top-1 -right-2 bg-rose text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              0
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-mocha/40 backdrop-blur-sm md:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[80%] max-w-xs bg-ivory p-8 flex flex-col gap-8 md:hidden"
            >
              <button onClick={() => setIsMobileMenuOpen(false)} className="self-end text-mocha">
                <X size={24} />
              </button>
              <div className="flex flex-col gap-6 text-xl font-serif italic text-mocha">
                <a href="#shop" onClick={() => setIsMobileMenuOpen(false)}>Shop All</a>
                <a href="#routines" onClick={() => setIsMobileMenuOpen(false)}>Routines</a>
                <a href="#ingredients" onClick={() => setIsMobileMenuOpen(false)}>Ingredients</a>
                <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>About Us</a>
                <a href="#reviews" onClick={() => setIsMobileMenuOpen(false)}>Customer Reviews</a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}

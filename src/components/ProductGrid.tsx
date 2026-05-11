import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { PRODUCTS } from '../constants';

const CATEGORIES = ['All', 'Serums', 'Moisturizers', 'Cleansers', 'SPF'];

export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <section id="shop" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <span className="text-rose uppercase tracking-[0.3em] text-xs font-semibold">Customer Favorites</span>
            <h2 className="font-serif text-5xl text-mocha mt-4">Our Bestsellers</h2>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-xs font-semibold uppercase tracking-widest transition-all ${
                  activeCategory === cat 
                    ? 'bg-mocha text-white shadow-lg' 
                    : 'bg-ivory text-mocha/60 hover:bg-blush/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((p, idx) => (
              <motion.div
                layout
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group flex flex-col h-full"
              >
                {/* Image Container */}
                <div className={`relative aspect-[4/5] rounded-[2rem] overflow-hidden ${p.color} bg-opacity-30 flex items-center justify-center p-12 transition-transform duration-700 group-hover:scale-[1.02]`}>
                  {/* Badge */}
                  {p.badge && (
                    <div className={`absolute top-6 left-6 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      p.badge === 'Bestseller' ? 'bg-mocha text-white' : 
                      p.badge === 'New' ? 'bg-rose text-white' : 'bg-gold text-white'
                    }`}>
                      {p.badge}
                    </div>
                  )}

                  {/* Icon Heart */}
                  <button className="absolute top-6 right-6 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-mocha hover:text-rose transition-colors shadow-soft">
                    <Heart size={20} strokeWidth={1.5} />
                  </button>

                  {/* Product Mockup (Simple) */}
                  <div className="relative w-32 h-44 bg-white rounded-2xl shadow-2xl flex flex-col  overflow-hidden border border-white/50">
                    <div className="h-4 bg-mocha/5 w-full mt-4" />
                    <div className="p-4 flex flex-col gap-2">
                       <div className="w-8 h-1 bg-rose/30 rounded-full" />
                       <div className="w-12 h-1 bg-mocha/10 rounded-full" />
                    </div>
                    <div className="mt-auto h-1 w-full bg-gradient-to-r from-rose to-gold opacity-30" />
                  </div>

                  <div className="absolute inset-0 bg-mocha/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                    <button className="bg-white text-mocha px-8 py-3 rounded-full font-medium tracking-wide shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                      Quick View
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="mt-8 flex flex-col flex-1">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className={i < Math.floor(p.rating) ? 'fill-gold text-gold' : 'text-mocha/10'} />
                    ))}
                    <span className="text-[10px] text-mocha/40 ml-2 font-medium">({p.reviews} reviews)</span>
                  </div>
                  
                  <h3 className="font-serif text-2xl text-mocha mb-2 group-hover:text-mocha-light transition-colors">
                    {p.name}
                  </h3>
                  
                  <div className="text-[10px] uppercase font-bold tracking-[0.15em] text-rose">
                    Best for: {p.bestFor}
                  </div>
                  
                  <p className="text-gray-text text-sm mt-3 line-clamp-2 leading-relaxed italic">
                    {p.description}
                  </p>

                  <div className="mt-auto pt-6 flex items-center justify-between">
                    <span className="text-xl font-medium text-mocha">${p.price}.00</span>
                    <button className="flex items-center gap-2 bg-mocha text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-mocha-light hover:scale-105 transition-all shadow-md">
                      <ShoppingCart size={16} />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

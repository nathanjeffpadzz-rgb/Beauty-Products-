import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const INGREDIENTS = [
  {
    id: 'nia',
    name: 'Niacinamide',
    short: 'Fades dark spots in 4 weeks',
    full: 'A form of Vitamin B3 that works to strengthen the skin\'s barrier, improve texture, and balance oil production while visibly reducing the appearance of pores and hyperpigmentation.'
  },
  {
    id: 'vit',
    name: 'Vitamin C',
    short: 'Unrivaled brightening agent',
    full: 'Our ultra-stable 15% Vitamin C complex provides superior antioxidant protection and stimulates collagen production for skin that glows from within.'
  },
  {
    id: 'cer',
    name: 'Ceramides',
    short: 'The ultimate barrier builder',
    full: 'Naturally occurring lipids that make up 50% of your skin barrier. We use a bio-identical triple complex to lock in moisture and protect against urban stressors.'
  },
  {
    id: 'ret',
    name: 'Retinal',
    short: 'Advanced age reversal',
    full: 'A potent Vitamin A derivative that works 11x faster than standard Retinol, accelerating cell turnover and smoothing fine lines with significantly less irritation.'
  }
];

export default function Ingredients() {
  const [activeIngredient, setActiveIngredient] = useState<string | null>(null);

  return (
    <section id="ingredients" className="py-24 bg-mocha text-white overflow-hidden relative">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
        {/* Left: Interactive Ingredients */}
        <div className="lg:col-span-12 xl:col-span-5 flex flex-col gap-6">
          <h3 className="font-serif text-3xl text-gold italic mb-4">Scientific Powerhouse</h3>
          <div className="flex flex-col divide-y divide-white/10">
            {INGREDIENTS.map(ing => (
              <div key={ing.id} className="py-6">
                <button 
                  onClick={() => setActiveIngredient(activeIngredient === ing.id ? null : ing.id)}
                  className="w-full flex items-center justify-between group"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-xl font-serif text-gold group-hover:bg-gold group-hover:text-mocha transition-all">
                      {ing.name.charAt(0)}
                    </div>
                    <div className="text-left">
                      <div className="text-xl font-serif">{ing.name}</div>
                      <div className="text-sm text-white/50">{ing.short}</div>
                    </div>
                  </div>
                  <ChevronDown className={`text-gold transition-transform duration-300 ${activeIngredient === ing.id ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {activeIngredient === ing.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 pl-18 pr-4 text-sm text-white/70 leading-relaxed font-light">
                        {ing.full}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Story */}
        <div className="lg:col-span-12 xl:col-span-7">
          <div className="max-w-2xl">
            <span className="text-rose uppercase tracking-[0.4em] text-xs font-semibold">Our Philosophy</span>
            <h2 className="font-serif text-5xl md:text-7xl mt-8 leading-[1.1]">
              We Believe Skincare Should Have Nothing to Hide.
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 opacity-80 text-sm font-light leading-relaxed">
              <p>
                The beauty industry is filled with fillers and empty promises. We started Lumina to create the products we couldn't find: clinically-backed formulas with concentrations that actually make a difference.
              </p>
              <p>
                Every ingredient in our lab is chosen for its efficacy and purity. We combine the best of botanical wisdom with the precision of modern dermatology to deliver results you can see and feel.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-8 mt-12">
              <div className="flex flex-col gap-2">
                <span className="text-gold font-serif italic text-xl">Clean Beauty</span>
                <span className="text-[10px] uppercase tracking-widest opacity-50">EWG Verified™</span>
              </div>
              <div className="w-px h-10 bg-white/10 hidden sm:block" />
              <div className="flex flex-col gap-2">
                <span className="text-gold font-serif italic text-xl">Ethics First</span>
                <span className="text-[10px] uppercase tracking-widest opacity-50">Leaping Bunny Certified</span>
              </div>
              <div className="w-px h-10 bg-white/10 hidden sm:block" />
              <div className="flex flex-col gap-2">
                <span className="text-gold font-serif italic text-xl">Sustainably Sourced</span>
                <span className="text-[10px] uppercase tracking-widest opacity-50">1% for the Planet</span>
              </div>
            </div>

            <button className="mt-16 border-b border-gold text-gold pb-2 font-medium tracking-wide hover:text-white hover:border-white transition-all uppercase text-xs">
              Read Our Full Ingredient Dictionary
            </button>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none" />
    </section>
  );
}

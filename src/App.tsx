import { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import SkinQuiz from './components/SkinQuiz';
import ProductGrid from './components/ProductGrid';
import Ingredients from './components/Ingredients';
import Routines from './components/Routines';
import Results from './components/Results';
import Reviews from './components/Reviews';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import ExitIntent from './components/ExitIntent';

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <main className="relative selection:bg-rose selection:text-white overflow-x-hidden">
      <Navigation onCartOpen={() => setIsCartOpen(true)} />
      
      <Hero />
      <SkinQuiz />
      <ProductGrid />
      <Ingredients />
      <Routines />
      <Results />
      <Reviews />
      <Newsletter />
      <Footer />

      {/* Global Overlays */}
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <ExitIntent />
      
      {/* Scroll to Top Simulation */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-14 h-14 bg-white shadow-2xl rounded-full flex items-center justify-center text-mocha hover:text-rose transition-all hover:-translate-y-2 z-40 border border-mocha/5"
      >
        <span className="font-serif italic text-xl">↑</span>
      </button>

      {/* Cookie Banner (Simple) */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-4 pointer-events-none">
         <div className="container mx-auto flex justify-center">
            <div className="bg-white/90 backdrop-blur-md px-8 py-4 rounded-full shadow-2xl border border-mocha/5 flex items-center gap-8 pointer-events-auto max-w-full">
               <p className="text-[10px] font-bold uppercase tracking-widest text-mocha/50 whitespace-nowrap hidden sm:block">
                  We use cookies for a better ritual experience.
               </p>
               <div className="flex gap-4">
                  <button className="text-[10px] font-bold uppercase tracking-widest text-rose">Accept</button>
                  <button className="text-[10px] font-bold uppercase tracking-widest text-mocha/20">Manage</button>
               </div>
            </div>
         </div>
      </div>
    </main>
  );
}


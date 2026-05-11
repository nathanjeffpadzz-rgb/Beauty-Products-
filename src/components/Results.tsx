import { useState, useRef } from 'react';
import { motion } from 'motion/react';

const RESULTS = [
  {
    id: 1,
    name: 'Mia R.',
    product: 'Vitamin C Serum',
    weeks: 6,
    rating: 5,
    beforeGrad: 'linear-gradient(135deg, #F2DCD3 0%, #D8B4A6 100%)',
    afterGrad: 'linear-gradient(135deg, #F9EBE6 0%, #E8A598 100%)'
  },
  {
    id: 2,
    name: 'James L.',
    product: 'AHA/BHA Toner',
    weeks: 4,
    rating: 5,
    beforeGrad: 'linear-gradient(135deg, #D4E0D9 0%, #A9C2B1 100%)',
    afterGrad: 'linear-gradient(135deg, #E5EBE7 0%, #C7D8CC 100%)'
  }
];

export default function Results() {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const relativeX = Math.max(0, Math.min(x - rect.left, rect.width));
    setSliderPos((relativeX / rect.width) * 100);
  };

  return (
    <section id="results" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <span className="text-rose uppercase tracking-[0.3em] text-xs font-semibold">Real Results</span>
            <h2 className="font-serif text-5xl md:text-6xl text-mocha mt-4">See the Difference</h2>
            <p className="text-gray-text mt-6 text-lg">
              Unretouched photos from real customers. Consistent results in 4–8 weeks of LUMINA usage.
            </p>
          </div>
          <button className="hidden md:block bg-mocha text-white px-10 py-4 rounded-full font-medium tracking-wide hover:bg-mocha-light transition-all shadow-lg">
            Shop the Products Used
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Main Slider Display */}
          <div 
            ref={containerRef}
            className="relative h-[500px] rounded-[3rem] overflow-hidden cursor-ew-resize group shadow-2xl"
            onMouseMove={handleMove}
            onTouchMove={handleMove}
          >
            {/* After (Bottom) */}
            <div 
              className="absolute inset-0 flex items-center justify-center p-12 text-white/10 italic text-9xl font-serif pointer-events-none"
              style={{ background: RESULTS[0].afterGrad }}
            >
              After
            </div>

            {/* Before (Top layer clipped) */}
            <div 
              className="absolute inset-0 flex items-center justify-center p-12 text-mocha/10 italic text-9xl font-serif pointer-events-none overflow-hidden"
              style={{ 
                background: RESULTS[0].beforeGrad,
                clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                filter: 'grayscale(0.4) contrast(0.9)'
               }}
            >
              Before
            </div>

            {/* Labels */}
            <div className="absolute top-8 left-8 bg-mocha/20 backdrop-blur-md px-4 py-1 rounded-full text-white text-[10px] uppercase font-bold tracking-widest z-20">Before</div>
            <div className="absolute top-8 right-8 bg-rose/40 backdrop-blur-md px-4 py-1 rounded-full text-white text-[10px] uppercase font-bold tracking-widest z-20">After</div>

            {/* Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 w-0.5 bg-white z-30" 
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center text-mocha border-4 border-white">
                <div className="flex gap-0.5">
                  <div className="w-0.5 h-3 bg-mocha/20 rounded-full" />
                  <div className="w-0.5 h-3 bg-mocha/20 rounded-full" />
                </div>
              </div>
            </div>

            {/* User Info Overlay */}
            <div className="absolute bottom-8 left-0 right-0 px-8 z-20">
               <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <h4 className="font-serif text-xl text-mocha">{RESULTS[0].name}</h4>
                    <p className="text-xs text-mocha/60 uppercase tracking-widest mt-1">Used: {RESULTS[0].product} for {RESULTS[0].weeks} weeks</p>
                  </div>
                  <div className="flex items-center gap-4">
                     <span className="text-gold font-bold italic">"Life changing"</span>
                     <div className="w-px h-6 bg-mocha/10" />
                     <button className="text-mocha hover:text-rose transition-colors text-sm font-bold uppercase tracking-widest">Shop</button>
                  </div>
               </div>
            </div>
          </div>

          {/* Secondary Info / CTA */}
          <div className="flex flex-col justify-center">
            <h3 className="font-serif text-4xl text-mocha mb-8">Clinically Observable Changes</h3>
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="text-4xl font-serif text-rose italic w-16">01</div>
                <div>
                   <h5 className="font-serif text-xl text-mocha mb-2">94% Saw Improved Texture</h5>
                   <p className="text-sm text-gray-text leading-relaxed">In a 30-day independent trial, users reported visibly smoother skin after just 2 weeks of nightly peptide application.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="text-4xl font-serif text-rose italic w-16">02</div>
                <div>
                   <h5 className="font-serif text-xl text-mocha mb-2">88% Reported Brighter Complexion</h5>
                   <p className="text-sm text-gray-text leading-relaxed">Stable Vitamin C worked to significantly reduce the appearance of dark spots and uneven tone across all skin types tested.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="text-4xl font-serif text-rose italic w-16">03</div>
                <div>
                   <h5 className="font-serif text-xl text-mocha mb-2">100% Barrier Recovery</h5>
                   <p className="text-sm text-gray-text leading-relaxed">TEWL (Transepidermal Water Loss) tests showed a full restoration of the moisture barrier within 72 hours of first use.</p>
                </div>
              </div>
            </div>
            
            <p className="text-[10px] text-mocha/30 mt-12 uppercase tracking-widest font-medium italic">
               *Individual results may vary. Unretouched customer photography.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

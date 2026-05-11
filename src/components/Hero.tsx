import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-24 overflow-hidden grain-haze flex items-center">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-serif text-6xl md:text-8xl leading-[1.1] text-mocha font-light">
              Your Skin <br />
              <span className="italic font-medium">Deserves</span> the Truth.
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-text max-w-xl leading-relaxed"
          >
            Clinically tested formulas. Honest ingredients. Real results. 
            We believe in high-performance skincare that doesn't hide behind jargon.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap gap-4 mt-4"
          >
            <button className="bg-mocha text-white px-8 py-4 rounded-full font-medium tracking-wide hover:bg-mocha-light transition-all shadow-lg hover:shadow-xl">
              Shop Bestsellers
            </button>
            <button className="border border-rose text-rose px-8 py-4 rounded-full font-medium tracking-wide hover:bg-rose hover:text-white transition-all">
              Take the Skin Quiz
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex items-center gap-8 mt-12 text-[10px] md:text-sm font-medium uppercase tracking-[0.2em] text-mocha/50"
          >
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 flex items-center justify-center bg-rose/10 rounded-full text-rose">🌿</span>
              Clean Formulas
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 flex items-center justify-center bg-rose/10 rounded-full text-rose">🧬</span>
              Dermo Tested
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 flex items-center justify-center bg-rose/10 rounded-full text-rose">🐰</span>
              Cruelty Free
            </div>
          </motion.div>
        </div>

        {/* Right Content - Visual */}
        <div className="lg:col-span-5 relative flex justify-center items-center h-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative z-10"
          >
            {/* Serum Bottle CSS Art */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-48 h-80 bg-gradient-to-br from-white via-ivory to-blush rounded-[3rem] relative shadow-2xl overflow-hidden border border-white/50"
            >
              <div className="absolute top-0 left-0 right-0 h-1/4 bg-white/40 backdrop-blur-sm flex items-center justify-center">
                <div className="w-12 h-6 bg-rose/20 rounded-t-xl" />
              </div>
              <div className="mt-24 p-6 flex flex-col gap-4 text-center">
                <div className="font-serif italic text-mocha opacity-30 text-xl">Lumina</div>
                <div className="w-12 h-0.5 bg-mocha/10 mx-auto" />
                <div className="text-[10px] uppercase tracking-[0.3em] font-medium text-mocha/40">Glow Booster</div>
              </div>
              <div className="absolute bottom-10 left-0 right-0 h-2 bg-gradient-to-r from-rose/40 to-gold/40" />
            </motion.div>

            {/* Decorative blobs */}
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-rose/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-12 -right-12 w-80 h-80 bg-gold/10 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
      
      {/* Background Decorative Text */}
      <div className="absolute bottom-0 right-0 pointer-events-none select-none overflow-hidden translate-y-1/2">
        <span className="font-serif italic text-[15rem] leading-none text-mocha/5 whitespace-nowrap">
          Radiance
        </span>
      </div>
    </section>
  );
}

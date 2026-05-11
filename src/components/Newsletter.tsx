import { motion } from 'motion/react';
import { Mail, Check } from 'lucide-react';

export default function Newsletter() {
  return (
    <section className="bg-ivory border-y border-mocha/5">
      <div className="flex flex-col lg:flex-row h-full min-h-[600px]">
        {/* Left Aspect - Dark */}
        <div className="flex-1 bg-mocha text-white p-12 md:p-20 flex flex-col justify-center gap-8 relative overflow-hidden">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <span className="text-rose uppercase tracking-[0.4em] text-xs font-semibold">Join the Ritual</span>
            <h2 className="font-serif text-5xl md:text-7xl mt-6 leading-tight">
              Glow Rewards. <br />
              <span className="italic text-rose">Real Perks.</span>
            </h2>
            
            <div className="mt-12 space-y-6">
              {[
                '15% off your first order instantly',
                'Early access to new clinical launches',
                'Free skin consultations with our experts',
                'Points with every single purchase'
              ].map(benefit => (
                <div key={benefit} className="flex items-center gap-4 group">
                  <div className="w-6 h-6 bg-rose/20 rounded-full flex items-center justify-center text-rose group-hover:bg-rose group-hover:text-white transition-all">
                    <Check size={14} />
                  </div>
                  <span className="text-sm md:text-lg font-light opacity-90">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="mt-16 text-xs uppercase tracking-widest text-white/30 font-medium">
              Already a member? <a href="#" className="text-rose hover:text-white transition-colors border-b border-rose/30">Sign In</a>
            </div>
          </motion.div>

          {/* Decor */}
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-rose/10 rounded-full blur-[100px]" />
        </div>

        {/* Right Aspect - Form */}
        <div className="flex-1 p-12 md:p-24 flex flex-col justify-center items-center text-center bg-ivory relative grain-haze">
           <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full max-w-sm"
           >
              <div className="w-16 h-16 bg-mocha/5 rounded-full flex items-center justify-center text-rose mx-auto mb-8">
                 <Mail size={24} />
              </div>
              <h3 className="font-serif text-4xl text-mocha mb-4">Unlock Your Gift</h3>
              <p className="text-mocha/50 text-sm mb-12">
                 Join 50,000+ members receiving expert skin guidance and exclusive offers.
              </p>

              <form className="space-y-4" onSubmit={e => e.preventDefault()}>
                 <div className="space-y-4 text-left">
                    <div className="space-y-2">
                       <label className="text-[10px] uppercase tracking-widest font-bold text-mocha ml-4">Full Name</label>
                       <input 
                        type="text" 
                        placeholder="Skin enthusiast..."
                        className="w-full px-8 py-4 rounded-full border border-mocha/10 focus:outline-none focus:border-rose transition-all bg-white"
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] uppercase tracking-widest font-bold text-mocha ml-4">Email Address</label>
                       <input 
                        type="email" 
                        placeholder="glow@yourdomain.com"
                        className="w-full px-8 py-4 rounded-full border border-mocha/10 focus:outline-none focus:border-rose transition-all bg-white"
                       />
                    </div>
                 </div>

                 <button className="w-full bg-mocha text-white py-5 rounded-full font-bold uppercase tracking-widest text-[11px] hover:bg-rose transition-all shadow-xl hover:shadow-2xl translate-y-4 transform hover:-translate-y-1">
                    Claim My 15% Off
                 </button>

                 <p className="text-[9px] text-mocha/30 mt-8 px-4 uppercase tracking-[0.1em] leading-relaxed">
                    By joining, you agree to our Terms & Privacy. We promise never to spam — just honest skin science.
                 </p>
              </form>
           </motion.div>
        </div>
      </div>
    </section>
  );
}

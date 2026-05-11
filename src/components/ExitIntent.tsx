import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles } from 'lucide-react';

export default function ExitIntent() {
  const [isVisible, setIsVisible] = useState(false);
  const [hasDismissed, setHasDismissed] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasDismissed) {
        setIsVisible(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasDismissed]);

  const dismiss = () => {
    setIsVisible(false);
    setHasDismissed(true);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={dismiss}
            className="fixed inset-0 bg-mocha/60 backdrop-blur-md z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-white z-[110] rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row"
          >
            {/* Visual Side */}
            <div className="flex-1 bg-blush p-12 flex flex-col justify-center items-center gap-6 relative overflow-hidden text-center">
               <div className="w-20 h-20 bg-white/50 backdrop-blur-sm rounded-full flex items-center justify-center text-rose text-3xl shadow-soft">
                  <Sparkles size={32} />
               </div>
               <h3 className="font-serif text-3xl text-mocha italic">Wait! Don't leave your glow behind.</h3>
               <div className="text-mocha/40 text-[10px] uppercase font-bold tracking-[0.3em] leading-relaxed">Exclusive One-Time Offer</div>
               
               {/* Decor */}
               <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/20 rounded-full blur-2xl" />
               <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gold/10 rounded-full blur-2xl" />
            </div>

            {/* Form Side */}
            <div className="flex-1 p-12 md:p-16 flex flex-col justify-center relative bg-white">
               <button 
                 onClick={dismiss}
                 className="absolute top-8 right-8 text-mocha/20 hover:text-mocha transition-colors"
               >
                 <X size={24} />
               </button>

               <div className="flex flex-col gap-8">
                  <div>
                    <h4 className="font-serif text-4xl text-mocha mb-3">15% OFF</h4>
                    <p className="text-sm text-mocha/50 leading-relaxed">
                      Enter your email to unlock your welcome gift and claim your discount on your first Lumina order.
                    </p>
                  </div>

                  <div className="space-y-4">
                     <input 
                       type="email" 
                       placeholder="Enter your email address"
                       className="w-full px-8 py-4 rounded-full border border-mocha/10 focus:outline-none focus:border-rose transition-all bg-ivory"
                     />
                     <button className="w-full bg-mocha text-white py-5 rounded-full font-bold uppercase tracking-widest text-[11px] hover:bg-rose transition-all shadow-lg hover:-translate-y-1 transform">
                       Claim My Discount
                     </button>
                  </div>

                  <button 
                    onClick={dismiss}
                    className="text-[9px] uppercase tracking-widest font-bold text-mocha/30 hover:text-rose transition-colors text-center"
                  >
                    No thanks, I'll pay full price
                  </button>
               </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

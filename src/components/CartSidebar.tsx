import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';

export default function CartSidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-mocha/40 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-8 border-b border-mocha/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-rose" />
                <h3 className="font-serif text-2xl text-mocha">Your Ritual Bag</h3>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-ivory transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content (Empty State) */}
            <div className="flex-1 overflow-y-auto p-8 flex flex-col items-center justify-center text-center gap-6">
               <div className="w-24 h-24 bg-ivory rounded-full flex items-center justify-center text-mocha/20">
                  <ShoppingBag size={48} strokeWidth={1} />
               </div>
               <div>
                  <h4 className="font-serif text-2xl text-mocha mb-2">Your bag is empty</h4>
                  <p className="text-sm text-mocha/40 max-w-xs mx-auto">
                    It looks like you haven't started your skin ritual yet. Take the quiz to find your perfect match.
                  </p>
               </div>
               <button 
                 onClick={onClose}
                 className="bg-mocha text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-rose transition-all shadow-lg"
               >
                 Start Shopping
               </button>
            </div>

            {/* Footer Placeholder for actual items */}
            <div className="p-8 bg-ivory/50 border-t border-mocha/5 flex flex-col gap-6">
              <div className="flex justify-between items-center text-sm font-bold uppercase tracking-widest text-mocha/40">
                 <span>Subtotal</span>
                 <span>$0.00</span>
              </div>
              
              <div className="space-y-2">
                 <div className="flex justify-between items-center text-xs font-bold text-mocha">
                    <span>Free Shipping Progress</span>
                    <span>$60.00 left</span>
                 </div>
                 <div className="w-full h-1.5 bg-mocha/5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} className="h-full bg-rose" />
                 </div>
              </div>

              <button className="w-full bg-mocha text-white py-5 rounded-full font-bold uppercase tracking-widest text-[11px] flex items-center justify-center gap-3 hover:bg-rose transition-all shadow-xl group">
                 Checkout Now
                 <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

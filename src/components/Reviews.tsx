import { Star, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { REVIEWS } from '../constants';

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-blush/30 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-mocha/60 uppercase tracking-[0.3em] text-xs font-semibold">Community Love</span>
          <h2 className="font-serif text-5xl md:text-6xl text-mocha mt-4">10,000+ Happy Skin Days</h2>
          
          <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-12">
            <div className="text-center">
              <div className="text-6xl font-serif text-mocha leading-none mb-2">4.8</div>
              <div className="flex items-center gap-1 mb-2">
                 {[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-mocha text-mocha" />)}
              </div>
              <p className="text-[10px] uppercase font-bold tracking-widest text-mocha/40">Verified Reviews</p>
            </div>
            
            <div className="hidden md:block w-px h-24 bg-mocha/10" />
            
            <div className="w-full max-w-sm flex flex-col gap-2">
               {[5, 4, 3, 2, 1].map((star, idx) => (
                 <div key={star} className="flex items-center gap-4">
                    <span className="text-[10px] font-bold w-4">{star}★</span>
                    <div className="flex-1 h-1 bg-white/50 rounded-full overflow-hidden">
                       <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: idx === 0 ? '78%' : idx === 1 ? '14%' : '5%' }}
                        viewport={{ once: true }}
                        className="h-full bg-mocha"
                       />
                    </div>
                    <span className="text-[10px] font-bold w-8 text-mocha/40">{idx === 0 ? '78%' : idx === 1 ? '14%' : idx === 2 ? '5%' : '1%'}</span>
                 </div>
               ))}
            </div>
          </div>
        </div>

        {/* Scrolling Carousel Simulation */}
        <div className="relative">
          <div className="flex gap-8 overflow-x-auto pb-12 snap-x scrollbar-hide px-4 -mx-4 md:px-0 md:mx-0">
            {REVIEWS.map((review) => (
              <motion.div
                key={review.id}
                whileHover={{ y: -5 }}
                className="min-w-[320px] md:min-w-[400px] snap-center bg-white p-10 rounded-[2rem] shadow-card flex flex-col"
              >
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-gold text-gold" />)}
                </div>
                
                <h4 className="font-serif text-xl text-mocha mb-4 leading-snug">"{review.headline}"</h4>
                <p className="text-gray-text text-sm leading-relaxed italic mb-8 flex-1">
                  {review.body}
                </p>
                
                <div className="flex items-center justify-between mt-auto">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-ivory rounded-full flex items-center justify-center font-serif text-rose font-bold">
                        {review.author.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-xs text-mocha flex items-center gap-1">
                          {review.author}
                          <CheckCircle size={10} className="text-teal-500 fill-teal-500/20" />
                        </div>
                        <div className="text-[10px] text-mocha/40 uppercase tracking-widest font-medium">{review.product}</div>
                      </div>
                   </div>
                   <button className="text-[10px] font-bold uppercase tracking-widest text-mocha/40 hover:text-mocha transition-colors border border-mocha/10 px-3 py-1 rounded-full">
                      Helpful ({review.helpful})
                   </button>
                </div>
              </motion.div>
            ))}
            {/* Repeat for visual scroll depth if needed */}
             {REVIEWS.map((review) => (
              <div key={review.id + '-dup'} className="min-w-[320px] md:min-w-[400px] snap-center bg-white p-10 rounded-[2rem] shadow-card flex flex-col">
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-gold text-gold" />)}
                </div>
                <h4 className="font-serif text-xl text-mocha mb-4 leading-snug">"{review.headline}"</h4>
                <p className="text-gray-text text-sm leading-relaxed italic mb-8 flex-1">{review.body}</p>
                <div className="flex items-center justify-between mt-auto">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-ivory rounded-full flex items-center justify-center font-serif text-rose font-bold">
                        {review.author.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-xs text-mocha flex items-center gap-1">
                          {review.author}
                          <CheckCircle size={10} className="text-teal-500 fill-teal-500/20" />
                        </div>
                        <div className="text-[10px] text-mocha/40 uppercase tracking-widest font-medium">{review.product}</div>
                      </div>
                   </div>
                   <button className="text-[10px] font-bold uppercase tracking-widest text-mocha/40 border border-mocha/10 px-3 py-1 rounded-full">Helpful</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
           <button className="border border-mocha text-mocha px-10 py-3 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-mocha hover:text-white transition-all">
             See All 8,412 Reviews
           </button>
        </div>
      </div>
    </section>
  );
}

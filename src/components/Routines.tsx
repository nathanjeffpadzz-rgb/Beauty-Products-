import { motion } from 'motion/react';
import { Sparkles, Moon, Sun, ShoppingBag } from 'lucide-react';

const ROUTINES = [
  {
    id: 'am',
    name: 'AM Glow Routine',
    color: 'bg-[#FFEBCC]',
    icon: <Sun className="text-orange-500" size={24} />,
    save: 24,
    products: ['Cleanser', 'Vitamin C', 'SPF 50+'],
    price: 118,
    fullPrice: 142,
    accent: 'border-orange-200'
  },
  {
    id: 'pm',
    name: 'PM Repair Routine',
    color: 'bg-[#E6E6FA]',
    icon: <Moon className="text-purple-500" size={24} />,
    save: 28,
    products: ['Cleanser', 'Peptide Serum', 'Moisturizer'],
    price: 138,
    fullPrice: 166,
    accent: 'border-purple-200'
  },
  {
    id: 'reset',
    name: 'Weekly Reset Routine',
    color: 'bg-[#E0F2F1]',
    icon: <Sparkles className="text-teal-500" size={24} />,
    save: 30,
    products: ['AHA Toner', 'Moisturizer', 'Peptide Serum'],
    price: 150,
    fullPrice: 180,
    accent: 'border-teal-200'
  }
];

export default function Routines() {
  return (
    <section id="routines" className="py-24 bg-ivory overflow-hidden grain-haze">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-rose uppercase tracking-[0.3em] text-xs font-semibold">Shop By Routine</span>
          <h2 className="font-serif text-5xl md:text-6xl text-mocha mt-4 leading-tight">
            Build Your Ritual
          </h2>
          <p className="text-gray-text mt-6 text-lg max-w-xl mx-auto italic">
            Every great skin day starts with the right sequence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ROUTINES.map((routine, idx) => (
            <motion.div
              key={routine.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ y: -10 }}
              className={`relative p-10 rounded-[2.5rem] bg-white border ${routine.accent} group shadow-soft transition-all`}
            >
              <div className={`p-4 rounded-2xl w-fit ${routine.color} bg-opacity-40 mb-8`}>
                {routine.icon}
              </div>
              
              <h3 className="font-serif text-3xl text-mocha mb-4">{routine.name}</h3>
              
              <div className="space-y-3 mb-10">
                {routine.products.map(p => (
                  <div key={p} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-rose" />
                    <span className="text-sm text-mocha/70 font-medium">{p}</span>
                  </div>
                ))}
              </div>

              <div className="mb-10">
                <div className="flex items-end gap-3 mb-2">
                  <span className="text-4xl font-serif text-mocha">${routine.price}.00</span>
                  <span className="text-mocha/40 line-through text-lg mb-1">${routine.fullPrice}.00</span>
                </div>
                <div className="text-rose text-xs font-bold uppercase tracking-widest">
                  Save ${routine.save} with this bundle
                </div>
              </div>

              <div className="w-full h-1 bg-ivory rounded-full mb-8 overflow-hidden">
                <div className="bg-gold h-full w-4/5 rounded-full" />
              </div>

              <button className="w-full flex items-center justify-center gap-3 bg-mocha text-white py-4 rounded-full font-medium tracking-wide hover:shadow-xl transition-all group-hover:scale-[1.02]">
                <ShoppingBag size={18} />
                Shop This Routine
              </button>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
            <a href="#quiz" className="text-sm font-bold uppercase tracking-widest text-mocha/40 hover:text-rose transition-colors border-b border-transparent hover:border-rose pb-1">
                Or build your own routine — take our quiz
            </a>
        </div>
      </div>
    </section>
  );
}

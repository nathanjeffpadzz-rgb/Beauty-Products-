import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check } from 'lucide-react';

const STEPS = [
  {
    id: 1,
    title: "What's your skin type?",
    options: [
      { id: 'oily', label: 'Oily', icon: '✨' },
      { id: 'dry', label: 'Dry', icon: '🧴' },
      { id: 'combination', label: 'Combination', icon: '🌓' },
      { id: 'sensitive', label: 'Sensitive', icon: '🌸' }
    ]
  },
  {
    id: 2,
    title: "What's your main skin concern?",
    options: [
      { id: 'acne', label: 'Acne', subtitle: 'Target breakouts' },
      { id: 'aging', label: 'Anti-Aging', subtitle: 'Fine lines & firming' },
      { id: 'dullness', label: 'Dullness', subtitle: 'Glow & brightness' },
      { id: 'pigment', label: 'Pigmentation', subtitle: 'Dark spots' }
    ]
  },
  {
    id: 3,
    title: "How old are you?",
    options: [
      { id: 'under25', label: 'Under 25' },
      { id: '25-35', label: '25 – 35' },
      { id: '35-45', label: '35 – 45' },
      { id: '45+', label: '45+' }
    ]
  }
];

export default function SkinQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isFinished, setIsFinished] = useState(false);

  const handleSelect = (optionId: string) => {
    setAnswers(prev => ({ ...prev, [currentStep + 1]: optionId }));
    setTimeout(() => {
      if (currentStep < STEPS.length - 1) {
        setCurrentStep(prev => prev + 1);
      } else {
        setIsFinished(true);
      }
    }, 400);
  };

  return (
    <section id="quiz" className="py-24 bg-ivory relative grain-haze overflow-hidden">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <span className="text-rose uppercase tracking-[0.3em] text-xs font-semibold">Personalized For You</span>
          <h2 className="font-serif text-5xl md:text-6xl text-mocha mt-4 leading-tight">
            What Does Your Skin Need?
          </h2>
          <p className="text-gray-text mt-6 text-lg max-w-xl mx-auto">
            Answer 3 quick questions and we'll build your perfect high-performance routine.
          </p>
        </div>

        <div className="bg-white rounded-[2rem] p-8 md:p-16 shadow-shadow-soft relative min-h-[500px] flex flex-col">
          {!isFinished ? (
            <>
              {/* Progress Bar */}
              <div className="w-full bg-ivory h-1 rounded-full mb-16">
                <motion.div 
                  className="bg-rose h-full rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
                />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="flex-1"
                >
                  <h3 className="font-serif text-3xl text-mocha mb-10 text-center">
                    {STEPS[currentStep].title}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {STEPS[currentStep].options.map(option => (
                      <button
                        key={option.id}
                        onClick={() => handleSelect(option.id)}
                        className={`group p-6 rounded-2xl border text-left transition-all flex items-center justify-between ${
                          answers[currentStep + 1] === option.id 
                            ? 'border-rose bg-blush/20' 
                            : 'border-mocha/5 hover:border-rose/30 hover:bg-ivory/50'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          {STEPS[currentStep].id === 1 && (
                            <span className="text-2xl">{option.icon}</span>
                          )}
                          <div>
                            <div className="font-medium text-mocha">{option.label}</div>
                            {option.subtitle && (
                              <div className="text-xs text-mocha/50 mt-1">{option.subtitle}</div>
                            )}
                          </div>
                        </div>
                        {answers[currentStep + 1] === option.id && (
                          <div className="w-6 h-6 bg-rose rounded-full flex items-center justify-center text-white">
                            <Check size={14} />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <div className="w-20 h-20 bg-rose/10 rounded-full flex items-center justify-center text-3xl mx-auto mb-8">
                ✨
              </div>
              <h3 className="font-serif text-4xl text-mocha mb-4">We've Found Your Perfect Ritual</h3>
              <p className="text-gray-text max-w-sm mx-auto mb-10 leading-relaxed">
                Based on your skin profile, we recommend a routine focused on 
                <span className="text-mocha font-medium"> hydration and cell renewal</span>.
              </p>
              
              <div className="max-w-md mx-auto">
                <input 
                  type="email" 
                  placeholder="Enter your email to see results"
                  className="w-full px-8 py-4 rounded-full border border-mocha/10 mb-4 focus:outline-none focus:border-rose transition-colors"
                />
                <button className="w-full bg-mocha text-white py-4 rounded-full font-medium tracking-wide hover:bg-mocha-light transition-all shadow-lg">
                  Send My Results
                </button>
                <p className="text-[10px] text-mocha/40 mt-4 px-8 uppercase tracking-widest leading-loose">
                  Includes a one-time <span className="text-rose">15% off code</span> for your recommended products.
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Decorative */}
      <div className="absolute top-0 left-0 -translate-x-1/2 w-96 h-96 bg-rose/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 translate-x-1/2 w-96 h-96 bg-gold/5 rounded-full blur-[120px]" />
    </section>
  );
}

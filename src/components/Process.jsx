import { motion } from 'framer-motion';
import { Search, FolderOpen, Send, Mic, CheckCircle } from 'lucide-react';
import { process_steps } from '../data';

const iconMap = { Search, FolderOpen, Send, Mic, CheckCircle };

export default function Process() {
  return (
    <section id="process" className="section-padding bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-amber-100 text-amber-700 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">How It Works</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-navy-950 mb-4">
            Your Journey to Visa Success
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto text-lg">
            A clear, transparent 5-step process that takes you from application to approval with expert support at every milestone.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connector line — desktop */}
          <div className="hidden md:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-amber-300 via-amber-500 to-amber-300 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative z-10">
            {process_steps.map((step, i) => {
              const Icon = iconMap[step.icon] || CheckCircle;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="relative mb-4">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-navy-800 to-navy-600 flex items-center justify-center shadow-lg group-hover:shadow-amber-200 group-hover:shadow-xl transition-all duration-300">
                      <Icon className="w-8 h-8 text-amber-400" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow">
                      <span className="text-white text-xs font-bold">{step.step}</span>
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-navy-900 text-base mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-to-r from-navy-800 to-navy-600 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-navy-300 hover:shadow-xl transition-all"
          >
            Start Your Application Today
          </button>
        </motion.div>
      </div>
    </section>
  );
}

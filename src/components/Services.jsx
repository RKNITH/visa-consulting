import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plane, GraduationCap, Briefcase, Building2, Users, ArrowRightLeft,
  Heart, Home, Globe, Star, Scale, FileCheck, PenLine, MessageSquare,
  CalendarCheck, Shield, DollarSign, MapPin, Handshake, ChevronDown, ChevronUp
} from 'lucide-react';
import { services } from '../data';

const iconMap = {
  Plane, GraduationCap, Briefcase, Building2, Users, ArrowRightLeft,
  Heart, Home, Globe, Star, Scale, FileCheck, PenLine, MessageSquare,
  CalendarCheck, Shield, DollarSign, MapPin, Handshake
};

function ServiceCard({ service, index }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = iconMap[service.icon] || Globe;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: (index % 4) * 0.1 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden flex flex-col transition-shadow hover:shadow-xl"
    >
      <div className={`bg-gradient-to-br ${service.color} p-5 flex items-center justify-between`}>
        <div className="bg-white/20 rounded-xl p-3">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="text-right">
          <div className="text-white/70 text-xs font-body">Processing</div>
          <div className="text-white font-semibold text-sm">{service.time}</div>
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display font-bold text-lg text-navy-950 mb-2">{service.title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-3 flex-1">{service.desc}</p>
        <AnimatePresence>
          {expanded && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-1 mb-3"
            >
              {service.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-amber-500 font-bold mt-0.5">✓</span> {f}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-amber-600 font-semibold text-sm hover:text-amber-700 transition-colors mt-auto"
        >
          {expanded ? 'Show Less' : 'Learn More'}
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="visa-services" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-amber-100 text-amber-700 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Our Services</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-navy-950 mb-4">
            Every Visa. Every Country.
            <br /><span className="text-gradient">One Expert Team.</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            From tourist visas to permanent residency — we cover every immigration need with precision, transparency, and care.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

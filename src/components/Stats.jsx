import { motion } from 'framer-motion';

const Stats = () => {
  const stats = [
    { value: '3+', label: 'Projets présentés', color: 'from-accent-blue to-transparent' },
    { value: '2026', label: 'Diplôme DTS', color: 'from-accent-purple to-transparent' },
    { value: '4', label: 'Technologies principales', color: 'from-emerald-500 to-transparent' },
    { value: '1', label: 'Stage professionnel', color: 'from-amber-500 to-transparent' },
  ];

  return (
    <section className="py-20" aria-label="Repères du parcours">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            viewport={{ once: true, amount: 0.2 }}
            className="p-8 md:p-10 glass-card border border-white/5 rounded-[2.5rem] text-center relative overflow-hidden group"
          >
            <div className={`absolute inset-0 bg-linear-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-700`} />
            <h3 className="relative text-4xl md:text-6xl font-black mb-4 font-mono tracking-tighter text-white group-hover:text-accent-blue transition-colors">
              {stat.value}
            </h3>
            <p className="relative text-gray-500 text-[10px] md:text-xs uppercase tracking-[0.25em] font-bold font-orbitron">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Stats;

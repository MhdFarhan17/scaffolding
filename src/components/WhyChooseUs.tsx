'use client';

import { ShieldCheck, Truck, Wrench, HardHat } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WhyChooseUs({ dict }: { dict: any }) {
  const features = [
    {
      icon: <ShieldCheck className="h-10 w-10 text-construction-500" />,
      title: dict.reason1Title,
      description: dict.reason1Desc,
    },
    {
      icon: <HardHat className="h-10 w-10 text-construction-500" />,
      title: dict.reason2Title,
      description: dict.reason2Desc,
    },
    {
      icon: <Truck className="h-10 w-10 text-construction-500" />,
      title: dict.reason3Title,
      description: dict.reason3Desc,
    },
    {
      icon: <Wrench className="h-10 w-10 text-construction-500" />,
      title: dict.reason4Title,
      description: dict.reason4Desc,
    },
  ];

  return (
    <section className="py-24 bg-white dark:bg-charcoal-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-charcoal-900 dark:text-white mb-4">
            {dict.title}
          </h2>
          <p className="text-lg text-charcoal-600 dark:text-charcoal-300">
            {dict.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center p-6 bg-charcoal-50 dark:bg-charcoal-900 rounded-xl border border-charcoal-100 dark:border-charcoal-700 hover:shadow-lg transition-shadow"
            >
              <div className="mb-4 p-4 bg-white dark:bg-charcoal-800 rounded-full shadow-sm">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-charcoal-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-charcoal-600 dark:text-charcoal-300 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

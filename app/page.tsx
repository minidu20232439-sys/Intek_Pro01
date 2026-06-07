'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Palette, Clock } from 'lucide-react';
import FeaturedProducts from '@/components/FeaturedProducts';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-20 left-10 w-72 h-72 bg-cyan-primary/10 rounded-full blur-3xl"
            animate={{
              y: [0, -30, 0],
              x: [0, 20, 0],
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-20 right-10 w-72 h-72 bg-blue-neon/10 rounded-full blur-3xl"
            animate={{
              y: [0, 30, 0],
              x: [0, -20, 0],
            }}
            transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          />
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            <motion.h1
              variants={itemVariants}
              className="heading-futuristic text-5xl md:text-7xl lg:text-8xl mb-6"
            >
              <span className="block text-gradient">INTEK LANKAN</span>
              <span className="block text-cyan-primary mt-2">SOLUTION</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-white-soft/80 mb-8 max-w-3xl mx-auto leading-relaxed"
            >
              Futuristic Design, Printing & Tech Solutions for Your Vision
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
            >
              <Link href="/shop" className="btn-primary inline-flex items-center justify-center gap-2">
                Start Shopping <ArrowRight size={20} />
              </Link>
              <Link href="/customize" className="btn-secondary inline-flex items-center justify-center gap-2">
                Explore Templates <Palette size={20} />
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto"
            >
              {[
                { icon: Zap, label: 'Fast Delivery', value: '24-48h' },
                { icon: Palette, label: 'Custom Designs', value: '500+' },
                { icon: Clock, label: 'Experience', value: '10+ yrs' },
              ].map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={idx}
                    className="card-glow p-6"
                  >
                    <Icon className="text-cyan-primary mx-auto mb-2" size={24} />
                    <p className="text-sm text-white-soft/60">{stat.label}</p>
                    <p className="text-2xl font-bold text-gradient mt-1">{stat.value}</p>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 md:py-32">
        <FeaturedProducts />
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-dark-navy/50 to-gray-dark/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-futuristic text-4xl md:text-5xl mb-6">
              Ready to Create Something <span className="text-gradient">Extraordinary?</span>
            </h2>
            <p className="text-white-soft/70 mb-8 text-lg max-w-2xl mx-auto">
              Let us bring your ideas to life with our cutting-edge design and printing services.
            </p>
            <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
              Get in Touch <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

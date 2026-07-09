'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="relative py-40 px-6 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[800px] rounded-full bg-aurora/5 blur-[200px]" />
      </div>
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] rounded-full bg-neon-cyan/3 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full bg-crimson/3 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="section-label mb-8 block"
        >
          Ready to Begin?
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tight mb-8"
        >
          Your Next<br />
          <span className="bg-gradient-to-r from-aurora via-neon-cyan to-crimson bg-clip-text text-transparent">
            Obsession
          </span><br />
          Awaits
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-white/35 text-lg md:text-xl font-light max-w-xl mx-auto mb-12 leading-relaxed"
        >
          Start your 30-day free trial. No commitments, no limits.
          Cancel anytime.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="btn-magnetic btn-primary group text-base px-10 py-4">
            Start Free Trial
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>
          <button className="btn-magnetic btn-ghost text-base px-10 py-4">
            View Plans
          </button>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 flex items-center justify-center gap-8 text-white/20 text-xs font-medium"
        >
          <span>✓ No credit card required</span>
          <span className="hidden sm:inline">✓ Cancel anytime</span>
          <span className="hidden sm:inline">✓ 4K HDR included</span>
        </motion.div>
      </div>
    </section>
  )
}

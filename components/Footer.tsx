'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm text-white/70">
            © {currentYear} Deepak Shivaji Patil. All rights reserved.
          </p>
          <p className="text-xs text-white/50 mt-2">
            AI Systems & Cloud Platform Architect | Gen AI & MLOps Engineer | 7x AWS Certified
          </p>
        </motion.div>
      </div>
    </footer>
  )
}


'use client'

import { motion } from 'framer-motion'
import { Trophy, Target, Zap, TrendingUp, Users, Award } from 'lucide-react'

// Football-themed stats displayed like match statistics
const matchStats = [
  {
    label: 'Years Experience',
    value: '13.8+',
    icon: Trophy,
    color: 'from-yellow-400 to-orange-500',
    description: 'Career Goals',
  },
  {
    label: 'Platform Availability',
    value: '99.9%',
    icon: Target,
    color: 'from-green-400 to-emerald-500',
    description: 'Uptime Record',
  },
  {
    label: 'Cost Reduction',
    value: '40%',
    icon: TrendingUp,
    color: 'from-blue-400 to-cyan-500',
    description: 'Cloud Savings',
  },
  {
    label: 'Engineers Mentored',
    value: '50+',
    icon: Users,
    color: 'from-purple-400 to-pink-500',
    description: 'Team Development',
  },
  {
    label: 'Deployment Speed',
    value: '60%',
    icon: Zap,
    color: 'from-red-400 to-rose-500',
    description: 'Faster Releases',
  },
  {
    label: 'AWS Certifications',
    value: '7x',
    icon: Award,
    color: 'from-indigo-400 to-violet-500',
    description: 'Certified Pro',
  },
]

export default function FootballStats() {
  return (
    <section className="py-20 bg-gradient-to-br from-green-50 via-white to-green-50 relative overflow-hidden">
      {/* Football field background pattern */}
      <div className="absolute inset-0 football-field opacity-10"></div>
      <div className="absolute inset-0 field-lines opacity-20"></div>

      {/* Animated football balls */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-12 h-12 rounded-full"
            initial={{
              x: `${20 + i * 30}%`,
              y: `${30 + i * 20}%`,
              opacity: 0.1,
            }}
            animate={{
              x: [`${20 + i * 30}%`, `${25 + i * 30}%`, `${20 + i * 30}%`],
              y: [`${30 + i * 20}%`, `${25 + i * 20}%`, `${30 + i * 20}%`],
              rotate: [0, 360],
            }}
            transition={{
              duration: 15 + i * 5,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <div className="w-full h-full bg-gradient-to-br from-white to-gray-200 rounded-full border-2 border-gray-300 relative overflow-hidden">
              {/* Football pattern */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-gray-400 rounded-full"></div>
              </div>
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-400"></div>
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-400"></div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full text-sm font-semibold mb-4"
          >
            ⚽ Career Match Stats
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600">
              Performance Scoreboard
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tracking wins, goals, and achievements on the field of cloud infrastructure
          </p>
        </motion.div>

        {/* Match Stats Grid - styled like a football scoreboard */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {matchStats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative group"
              >
                <div className="absolute -inset-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 blur transition-opacity duration-300 rounded-2xl bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400"></div>
                <div className="relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-6 border-2 border-green-100">
                  {/* Scoreboard-style header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${stat.color}`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider">{stat.description}</div>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900">{stat.label}</h3>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Football-themed CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-block px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full font-semibold shadow-lg">
            ⚽ Ready to score goals together? Let&apos;s connect!
          </div>
        </motion.div>
      </div>
    </section>
  )
}


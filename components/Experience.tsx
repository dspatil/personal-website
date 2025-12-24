'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Briefcase, Calendar, MapPin, Award, ChevronDown, ChevronUp, Trophy } from 'lucide-react'

const experiences = [
  {
    company: 'Roche',
    location: 'Pune, India',
    position: 'Tech Lead DevOps',
    period: 'May 2024 – Present',
    type: 'current',
    achievements: [
      'Spearheading AI/ML-powered innovations in Science & Research (R&D) team',
      'Designing solutions using AWS Generative AI for digital pathology and diagnostics',
      'Leading experimentation with emerging AI/ML frameworks and platforms',
      'Driving transformative advancements in pharmaceutical and healthcare solutions',
    ],
  },
  {
    company: 'Globant',
    location: 'Pune, India',
    position: 'Tech Lead DevOps',
    period: 'Jan 2022 – May 2024',
    achievements: [
      'Led SAP Hybris infrastructure for world\'s leading global cruise line',
      'Architected enterprise-wide observability across 100+ workloads in multi-cloud (AWS, Azure, OpenShift)',
      'Automated observability using Datadog, LogzIO, and Terraform, cutting troubleshooting time by 70%',
      'Implemented CI/CD pipelines using Tekton, ArgoCD, and GitOps for Kubernetes workloads',
      'Automated observability for SaaS tools (Snowflake, Postgres, Tekton pipelines)',
    ],
  },
  {
    company: 'Wipro Technologies',
    location: 'Pune, India',
    position: 'DevOps Lead',
    period: 'Jan 2017 – Jan 2022',
    achievements: [
      'Led cloud migration of £40+ billion asset Pensions & Annuity platform serving 22+ million policies',
      'Achieved 99.9% availability and reduced deployment time from 2 days to 60 minutes',
      'Optimized AWS cloud costs by 40% using auto-scaling, spot instances, and lifecycle policies',
      'Accelerated software releases by 60% through automated CI/CD pipelines',
      'Maintained 24/7 infrastructure for critical wealth management platform',
      'Migrated 50+ legacy APIs from WCF to GraphQL, improving query performance by 5x',
    ],
  },
  {
    company: 'Tavisca Solutions',
    location: 'Pune, India',
    position: 'Software Developer and DevOps',
    period: 'Oct 2012 – Dec 2016',
    achievements: [
      'Built complete CI/CD for enterprise-level hotel booking platform handling millions of searches',
      'Developed virtual cash system (VCash) handling millions of transactions daily with 99.99% reliability',
      'Cloud deployment automation using Chef, Packer, Terraform, and Consul',
      'Built identity, access control, and profile management system (Vexiere)',
      'Implemented social login, SSO, and multiple account linking functionalities',
    ],
  },
]

export default function Experience() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0) // First one expanded by default

  return (
    <section id="experience" className="py-20 bg-gradient-to-b from-white via-green-50/30 to-white relative overflow-hidden">
      {/* Subtle field pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-green-400/20"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-4 border-green-400/20 rounded-full"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full text-sm font-semibold mb-4"
          >
            ⚽ Career Journey
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600">
              Career History
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            13+ years of driving innovation and delivering exceptional results
          </p>
        </motion.div>

        {/* Compact Football-Themed Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical timeline line - styled like field center line with goal posts */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-green-500 via-emerald-500 to-green-500 transform md:-translate-x-1/2 shadow-lg rounded-full"></div>
          
          {/* Goal posts at top and bottom */}
          <div className="absolute left-6 md:left-1/2 top-0 transform md:-translate-x-1/2 -translate-x-3 w-6 h-8 border-2 border-green-400/30 rounded-t-lg"></div>
          <div className="absolute left-6 md:left-1/2 bottom-0 transform md:-translate-x-1/2 -translate-x-3 w-6 h-8 border-2 border-green-400/30 rounded-b-lg"></div>
          
          {/* Center circle indicator */}
          <div className="absolute left-6 md:left-1/2 top-1/2 transform md:-translate-x-1/2 -translate-y-1/2 -translate-x-8 w-16 h-16 border-2 border-green-400/20 rounded-full"></div>

          <div className="space-y-4">
            {experiences.map((exp, index) => {
              const isExpanded = expandedIndex === index
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Timeline football dot with period badge */}
                  <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 z-10 flex flex-col items-center -mt-8">
                    {/* Period badge above football - positioned higher to avoid collision */}
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="mb-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-2.5 py-1 rounded-lg text-[10px] font-bold shadow-lg whitespace-nowrap"
                    >
                      {exp.period}
                    </motion.div>
                    
                    {/* Football dot */}
                    <motion.div
                      className="w-5 h-5 bg-gradient-to-br from-white to-gray-200 rounded-full border-2 border-gray-400 shadow-lg cursor-pointer relative"
                      whileHover={{ scale: 1.3, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      onClick={() => setExpandedIndex(isExpanded ? null : index)}
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-2.5 h-2.5 border border-gray-500 rounded-full"></div>
                      </div>
                      <div className="absolute top-1/2 left-0 right-0 h-px bg-gray-500"></div>
                      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-500"></div>
                    </motion.div>
                  </div>

                  {/* Compact Card - Always Visible */}
                  <motion.div
                    className={`ml-16 md:ml-0 md:w-[48%] mt-8 ${
                      index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'
                    }`}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div
                      className={`bg-white rounded-xl shadow-lg transition-all duration-300 overflow-hidden border-l-4 cursor-pointer ${
                        exp.type === 'current'
                          ? 'border-green-500 shadow-green-200/50'
                          : 'border-gray-300'
                      } ${isExpanded ? 'shadow-2xl' : ''}`}
                      onClick={() => setExpandedIndex(isExpanded ? null : index)}
                    >
                      {/* Compact Header */}
                      <div className="p-4 md:p-5">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              {exp.type === 'current' && (
                                <Trophy className="w-4 h-4 text-yellow-500" />
                              )}
                              <h3 className="text-lg md:text-xl font-bold text-gray-900">
                                {exp.position}
                              </h3>
                            </div>
                            <div className="flex items-center text-blue-600 font-semibold text-sm mb-1">
                              <Briefcase className="w-3 h-3 mr-1.5" />
                              {exp.company}
                            </div>
                            <div className="flex items-center text-gray-500 text-xs gap-3">
                              <div className="flex items-center">
                                <MapPin className="w-3 h-3 mr-1" />
                                {exp.location}
                              </div>
                              <div className="flex items-center">
                                <Calendar className="w-3 h-3 mr-1" />
                                {exp.period}
                              </div>
                            </div>
                          </div>
                          <motion.div
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                            className="flex-shrink-0 ml-2"
                          >
                            <ChevronDown className="w-5 h-5 text-gray-400" />
                          </motion.div>
                        </div>

                        {/* Key Achievement Preview (Always Visible) - Football Goal Style */}
                        <div className="mt-3 pt-3 border-t border-gray-100">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-0.5 rounded">
                              ⚽ GOAL
                            </span>
                            <span className="text-xs text-gray-500">
                              {exp.achievements.length} achievements
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 line-clamp-2">
                            <Award className="w-3 h-3 inline mr-1.5 text-green-500" />
                            {exp.achievements[0]}
                          </p>
                        </div>
                      </div>

                      {/* Expandable Details */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="px-4 md:px-5 pb-4 md:pb-5 pt-0 border-t border-gray-100 bg-gradient-to-br from-green-50/50 to-white">
                              <ul className="space-y-2.5 mt-3">
                                {exp.achievements.slice(1).map((achievement, idx) => (
                                  <motion.li
                                    key={idx}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-start text-gray-700 text-sm"
                                  >
                                    <Award className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                    <span>{achievement}</span>
                                  </motion.li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}


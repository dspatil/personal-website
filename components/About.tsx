'use client'

import { motion } from 'framer-motion'
import { Award, Target, Rocket, Users } from 'lucide-react'

const highlights = [
  {
    icon: Rocket,
    title: 'Multi-Agent AI Architect',
    description: 'Architected LLM-powered Portfolio Intelligence Expert using LangGraph multi-agent orchestration for pharmaceutical drug-target viability assessment',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Award,
    title: 'Scientific Data Platform',
    description: 'Led architecture of airDB, an AIRR scientific data discovery platform using ontology-driven modeling, Neptune GraphDB, and OpenSearch',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Target,
    title: 'Cloud Migration Leader',
    description: 'Led AWS migration of GBP 40B+ pensions platform serving 22M+ policies, achieving high availability and reducing deployment from days to ~1 hour',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Users,
    title: 'Team Mentor & Leader',
    description: 'Mentored 50+ engineers through DevOps bootcamps, upskilling teams in AWS, Terraform, CI/CD, Git, GitOps, and production engineering',
    color: 'from-orange-500 to-red-500',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Subtle background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-deep-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-deep-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
                    className="inline-block px-4 py-2 bg-gradient-to-r from-deep-600 to-deep-500 text-white rounded-full text-sm font-semibold mb-6"
          >
            ⚽ About Me
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-deep-700 via-deep-600 to-deep-500">
              Architecting AI Systems
            </span>
            <br />
            <span className="text-gray-900">& Cloud Platforms</span>
          </h2>
        </motion.div>

        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto space-y-6"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-deep-400 to-deep-300 rounded-2xl blur-xl opacity-20"></div>
              <div className="relative bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-gray-200 shadow-xl">
                <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                  AI Systems, Solutions &amp; Cloud platform architect and <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-deep-700 to-deep-600">GenAI &amp; MLOps engineer</span> with 13.8+ years designing, building, and operating production-grade systems across pharmaceutical R&amp;D, insurance, wealth management, travel commerce, and enterprise platforms.
                </p>
                <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                  Strong Python, cloud, and platform engineering background with recent hands-on ownership of <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-deep-600 to-deep-500">multi-agent LLM orchestration</span> using LangGraph, LangChain, Claude, MCPs, Docker, and GitLab CI/CD.
                </p>
                <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                  Known for making system-level architecture decisions, translating ambiguous scientific and business workflows into reliable <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-deep-500 to-deep-600">AI-enabled platforms</span>, and embedding security, observability, governance, and resilience into everyday engineering delivery.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">7x AWS certified</span>, including Machine Learning - Specialty, Security - Specialty, and Solutions Architect - Professional, plus Terraform and GCP certifications.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-12 grid grid-cols-2 gap-6 max-w-4xl mx-auto"
          >
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30, rotateY: -15 }}
                  whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  className="relative group"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 blur transition-opacity duration-300 rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
                  <div className={`relative bg-gradient-to-br ${highlight.color} p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 h-full flex flex-col`}>
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 w-fit mb-4">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-bold text-white mb-2 text-lg">{highlight.title}</h4>
                    <p className="text-sm text-white/90 leading-relaxed">{highlight.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

      </div>
    </section>
  )
}


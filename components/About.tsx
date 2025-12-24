'use client'

import { motion } from 'framer-motion'
import { Award, Target, Rocket, Users } from 'lucide-react'

const highlights = [
  {
    icon: Rocket,
    title: 'Cloud Migration Leader',
    description: 'Led migration of £40+ billion asset platform serving 22+ million policies, achieving 99.9% availability',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Award,
    title: 'Cost Optimization Expert',
    description: 'Saved 40% in cloud costs using auto-scaling, spot instances, and lifecycle policies',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Target,
    title: 'Deployment Acceleration',
    description: 'Reduced deployment time from 2 days to 60 minutes, accelerating releases by 60%',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Users,
    title: 'Team Mentor & Leader',
    description: 'Trained & mentored 50+ engineers through DevOps bootcamps, upskilling teams in AWS, Kubernetes, and AI/ML',
    color: 'from-orange-500 to-red-500',
  },
]

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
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
            className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full text-sm font-semibold mb-4"
          >
            ⚽ About Me
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600">
              Driving Innovation
            </span>
            <br />
            <span className="text-gray-900">in Cloud & DevOps</span>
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
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-purple-400 rounded-2xl blur-xl opacity-20"></div>
              <div className="relative bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-gray-200 shadow-xl">
                <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                  With <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">13+ years</span> of expertise in DevOps, Cloud Infrastructure, and Automation, I specialize in architecting scalable, enterprise-grade cloud solutions that drive efficiency, cost savings, and operational excellence.
                </p>
                <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                  Currently, I&apos;m spearheading <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">AI/ML-powered innovations</span> at Roche R&D (Science & Research), optimizing digital pathology, data-driven research, and diagnostics using AWS Generative AI services.
                </p>
                <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                  My expertise spans <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600">AWS (7x Certified)</span>, Kubernetes, Terraform, CI/CD pipelines, and AI/ML automation. I&apos;m passionate about leveraging automation, cloud-native technologies, and AI to drive business transformation, with a proven track record of leading large-scale cloud transformations across multiple industries.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Beyond technical implementation, I&apos;ve trained and mentored <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">50+ engineers</span> through DevOps bootcamps, upskilling teams in AWS, Kubernetes, Terraform, and AI-driven cloud solutions. I&apos;ve also optimized SAP Hybris infrastructure for global cruise lines, saving 50+ hours per deployment across 20+ ships.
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


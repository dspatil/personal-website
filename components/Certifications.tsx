'use client'

import { motion } from 'framer-motion'
import { Award, CheckCircle } from 'lucide-react'

const certifications = [
  {
    name: 'AWS Certified Solutions Architect - Professional',
    issuer: 'Amazon Web Services',
    category: 'AWS',
    level: 'Professional',
  },
  {
    name: 'AWS Certified Machine Learning – Specialty',
    issuer: 'Amazon Web Services',
    category: 'AWS',
    level: 'Specialty',
  },
  {
    name: 'AWS Certified AI Practitioner',
    issuer: 'Amazon Web Services',
    category: 'AWS',
    level: 'Specialty',
  },
  {
    name: 'AWS Certified Security – Specialty',
    issuer: 'Amazon Web Services',
    category: 'AWS',
    level: 'Specialty',
  },
  {
    name: 'AWS Certified Solutions Architect - Associate',
    issuer: 'Amazon Web Services',
    category: 'AWS',
    level: 'Associate',
  },
  {
    name: 'AWS Certified Developer - Associate',
    issuer: 'Amazon Web Services',
    category: 'AWS',
    level: 'Associate',
  },
  {
    name: 'AWS Certified SysOps Administrator - Associate',
    issuer: 'Amazon Web Services',
    category: 'AWS',
    level: 'Associate',
  },
  {
    name: 'HashiCorp Certified: Terraform Associate',
    issuer: 'HashiCorp',
    category: 'Infrastructure',
    level: 'Associate',
  },
  {
    name: 'GCP - Associate Cloud Engineer',
    issuer: 'Google Cloud',
    category: 'GCP',
    level: 'Associate',
  },
]

export default function Certifications() {
  const awsCount = certifications.filter(c => c.category === 'AWS').length

  return (
    <section id="certifications" className="py-20 bg-gradient-to-br from-yellow-50 via-white to-yellow-50 relative overflow-hidden">
      {/* Trophy/medal pattern background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-32 h-32 border-4 border-yellow-400/30 rounded-full transform -translate-x-1/2"></div>
        <div className="absolute top-0 right-1/4 w-32 h-32 border-4 border-yellow-400/30 rounded-full transform translate-x-1/2"></div>
        <div className="absolute bottom-0 left-1/2 w-40 h-40 border-4 border-yellow-400/30 rounded-full transform -translate-x-1/2"></div>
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
            className="inline-block px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-full text-sm font-semibold mb-4"
          >
            🏆 Certifications & Awards
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 via-orange-600 to-amber-600">
              Certifications
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Continuous learning and validation of expertise
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-yellow-500 via-orange-500 to-amber-500 rounded-2xl p-8 md:p-12 text-white mb-12 text-center relative overflow-hidden"
        >
          {/* Trophy shine effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute top-4 right-4 text-6xl opacity-20"
          >
            🏆
          </motion.div>
          <Award className="w-16 h-16 mx-auto mb-4 relative z-10" />
          <h3 className="text-3xl font-bold mb-2 relative z-10">{awsCount}x AWS Certified</h3>
          <p className="text-xl text-white/90 relative z-10">
            Plus certifications in Terraform, GCP, and more
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6 border-l-4 border-primary-500"
            >
              <div className="flex items-start mb-4">
                <div className="bg-primary-100 p-2 rounded-lg mr-4">
                  <CheckCircle className="w-6 h-6 text-primary-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{cert.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{cert.issuer}</p>
                  <div className="flex gap-2">
                    <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs font-semibold">
                      {cert.category}
                    </span>
                    <span className="px-2 py-1 bg-gray-200 text-gray-700 rounded text-xs font-semibold">
                      {cert.level}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}


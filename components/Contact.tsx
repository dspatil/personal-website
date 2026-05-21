'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, Linkedin, FileText, ArrowUp, BookOpen } from 'lucide-react'

const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: 'inbox.dpatil@gmail.com',
    href: 'mailto:inbox.dpatil@gmail.com',
    color: 'from-deep-600 to-deep-500',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 9021284186',
    href: 'tel:+919021284186',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/dpatil1410',
    href: 'https://linkedin.com/in/dpatil1410',
    color: 'from-deep-500 to-deep-600',
  },
  {
    icon: BookOpen,
    label: 'Medium',
    value: 'dspatil.medium.com',
    href: 'https://dspatil.medium.com/',
    color: 'from-gray-700 to-gray-900',
  },
]

export default function Contact() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-gradient-to-br from-slate-950 via-deep-950 to-slate-950 relative overflow-hidden">
      {/* Stadium/field background pattern */}
      <div className="absolute inset-0 opacity-10">
        {/* Stadium stands effect */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/20 to-transparent"></div>
        {/* Field center circle */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-4 border-white/10 rounded-full"></div>
        {/* Center line */}
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/10"></div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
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
            ⚽ Let&apos;s Connect
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-white">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-green-200 to-white">
              Let&apos;s Connect
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-emerald-400 mx-auto mb-4"></div>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Open to discussing opportunities, collaborations, or just connecting with fellow professionals
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactMethods.map((method, index) => {
            const Icon = method.icon
            return (
              <motion.a
                key={index}
                href={method.href}
                target={method.href.startsWith('http') ? '_blank' : undefined}
                rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-md rounded-xl p-6 hover:bg-white/20 transition-all text-center group"
              >
                <div className={`inline-flex p-4 rounded-lg bg-gradient-to-r ${method.color} mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-white font-semibold mb-2">{method.label}</h3>
                <p className="text-primary-100 text-sm break-all">{method.value}</p>
              </motion.a>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Open to Opportunities
            </h3>
            <p className="text-primary-100 mb-6">
              I&apos;m passionate about leveraging automation, cloud-native technologies, and AI to drive business transformation. I&apos;m always interested in discussing new projects, innovative solutions, and opportunities to contribute to impactful initiatives. Whether it&apos;s consulting, full-time roles, or collaboration on interesting projects, feel free to reach out!
            </p>
            <div className="mt-6 pt-6 border-t border-white/20">
              <p className="text-primary-100 text-sm mb-3">💡 <strong>Thought Leadership:</strong> Read my insights on DevOps, Cloud Architecture, and AI/ML on Medium</p>
              <a
                href="https://dspatil.medium.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors text-sm font-medium"
              >
                <BookOpen size={16} />
                Visit My Medium Blog
              </a>
            </div>
          </div>
        </motion.div>

        {/* Scroll to top button */}
        <motion.button
          onClick={scrollToTop}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.1 }}
          className="fixed bottom-8 right-8 bg-primary-600 text-white p-4 rounded-full shadow-lg hover:bg-primary-700 transition-colors z-50"
          aria-label="Scroll to top"
        >
          <ArrowUp size={24} />
        </motion.button>
      </div>
    </section>
  )
}


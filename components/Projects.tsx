'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, Globe } from 'lucide-react'

const projects = [
  {
    title: 'AI/ML-Powered Digital Pathology Platform',
    description: 'Spearheading AI/ML innovations in Science & Research (R&D) at Roche, designing solutions using AWS Generative AI services for digital pathology, data-driven research, and diagnostics. Leading experimentation with emerging AI/ML frameworks.',
    tech: ['AWS Generative AI', 'AI/ML', 'Cloud Architecture', 'Healthcare Tech', 'Python'],
    status: 'In Progress',
    category: 'AI/ML & Cloud',
    company: 'Roche',
  },
  {
    title: 'Enterprise Multi-Cloud Observability Platform',
    description: 'Architected and implemented enterprise-wide observability across 100+ workloads in multi-cloud environment (AWS, Azure, OpenShift). Automated observability using Datadog, LogzIO, and Terraform, reducing troubleshooting time by 70%.',
    tech: ['Terraform', 'Datadog', 'LogzIO', 'Kubernetes', 'Multi-Cloud', 'AWS', 'Azure'],
    status: 'Production',
    category: 'DevOps & Observability',
    company: 'Globant',
  },
  {
    title: 'SAP Hybris Infrastructure for Global Cruise Line',
    description: 'Led SAP Hybris infrastructure for world\'s leading global cruise line. Optimized deployments across 20+ ships, saving 50+ hours per deployment and ensuring high availability for mission-critical e-commerce platform.',
    tech: ['SAP Hybris', 'Kubernetes', 'CI/CD', 'Terraform', 'AWS'],
    status: 'Production',
    category: 'Enterprise Infrastructure',
    company: 'Globant',
  },
  {
    title: 'Cloud Migration - £40B Pensions & Annuity Platform',
    description: 'Led cloud migration of £40+ billion asset Pensions & Annuity platform serving 22+ million policies from private cloud to AWS. Achieved 99.9% availability, reduced deployment time from 2 days to 60 minutes, and optimized cloud costs by 40%.',
    tech: ['AWS', 'Terraform', 'Jenkins', 'Kubernetes', 'PostgreSQL', 'CI/CD'],
    status: 'Production',
    category: 'Cloud Migration',
    company: 'Wipro',
  },
  {
    title: 'Legacy API Modernization - GraphQL Migration',
    description: 'Migrated 50+ legacy APIs from WCF to GraphQL, improving query performance by 5x. Modernized API architecture enabling better data fetching and reduced network overhead.',
    tech: ['GraphQL', 'API Gateway', 'Microservices', 'AWS', 'Node.js'],
    status: 'Production',
    category: 'API Modernization',
    company: 'Wipro',
  },
  {
    title: 'VCash - Virtual Cash System',
    description: 'Developed high-performance virtual cash system (VCash) handling millions of transactions daily with 99.99% reliability. Built complete payment processing infrastructure for enterprise hotel booking platform.',
    tech: ['Microservices', 'High Availability', 'Payment Systems', 'PostgreSQL', 'Redis'],
    status: 'Production',
    category: 'FinTech',
    company: 'Tavisca',
  },
  {
    title: 'Vexiere - Identity & Access Management System',
    description: 'Built comprehensive identity, access control, and profile management system (Vexiere). Implemented social login, SSO, and multiple account linking functionalities for enterprise travel platform.',
    tech: ['Identity Management', 'SSO', 'OAuth', 'Security', 'Microservices'],
    status: 'Production',
    category: 'Security & Identity',
    company: 'Tavisca',
  },
  {
    title: 'Enterprise Hotel Booking Platform CI/CD',
    description: 'Built complete CI/CD infrastructure for enterprise-level hotel booking platform handling millions of searches. Implemented cloud deployment automation using Chef, Packer, Terraform, and Consul.',
    tech: ['CI/CD', 'Terraform', 'Chef', 'Packer', 'Consul', 'AWS'],
    status: 'Production',
    category: 'DevOps Automation',
    company: 'Tavisca',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Football field pattern background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent 49px,rgba(34,197,94,0.2) 49px,rgba(34,197,94,0.2) 50px)] bg-[size:50px_50px]"></div>
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent 49px,rgba(34,197,94,0.2) 49px,rgba(34,197,94,0.2) 50px)] bg-[size:50px_50px]"></div>
        {/* Center circle */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-2 border-green-400/20 rounded-full"></div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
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
            Featured Projects
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600">
              Key Projects & Implementations
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Showcasing innovative solutions and large-scale implementations across industries
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, rotateY: -5 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, rotateY: 2 }}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          project.status === 'Production' 
                            ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white'
                            : project.status === 'In Progress'
                            ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white'
                            : 'bg-gradient-to-r from-blue-400 to-cyan-500 text-white'
                        }`}>
                          {project.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                          {project.category}
                        </span>
                        {project.company && (
                          <>
                            <span className="text-gray-400">•</span>
                            <span className="text-sm text-gray-600 font-medium">{project.company}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-6 leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <motion.span
                        key={techIndex}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + techIndex * 0.05 }}
                        className="px-3 py-1 bg-gradient-to-r from-blue-50 to-purple-50 text-gray-700 rounded-full text-xs font-medium border border-gray-200 hover:border-blue-300 transition-colors"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="inline-block px-6 py-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full border border-gray-200">
            <p className="text-gray-700 font-medium">
              Many more projects and implementations across cloud infrastructure, automation, and AI/ML
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


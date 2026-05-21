'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, Globe } from 'lucide-react'

const projects = [
  {
    title: 'Multi-Agent Portfolio Intelligence Expert',
    description: 'Architected and integrated an LLM-powered Portfolio Intelligence Expert into a LangGraph-based multi-agent orchestrator for pharmaceutical drug-target viability assessment. Designed MCP-based agent architecture over Streamable HTTP transport with multi-header authentication through MuleSoft API Gateway.',
    tech: ['LangGraph', 'Claude', 'MCP', 'Multi-Agent LLM', 'Python', 'PostgreSQL', 'Docker', 'GitLab CI/CD'],
    status: 'In Progress',
    category: 'Applied AI / LLM Systems',
    company: 'Roche',
  },
  {
    title: 'airDB - Scientific Data Discovery Platform',
    description: 'Led end-to-end architecture of airDB, a research platform for managing and querying Adaptive Immune Receptor Repertoire (AIRR) sequence data. Architected ontology-driven data modeling using Amazon Neptune GraphDB and OpenSearch for high-performance full-text and faceted discovery.',
    tech: ['Neptune GraphDB', 'OpenSearch', 'AWS DataSync', 'QuickSight', 'Microservices', 'Terraform', 'Kubernetes'],
    status: 'Production',
    category: 'Data Platform',
    company: 'Roche',
  },
  {
    title: 'Science & Research R&D AI/ML Innovation',
    description: 'Designed and implemented AI/ML and AWS Generative AI proof-of-concepts for digital pathology, diagnostics, and data-driven research workflows. Led experimentation with emerging AI/ML frameworks, translating research insights into scalable applications and reusable engineering patterns.',
    tech: ['AWS Generative AI', 'AI/ML', 'SageMaker', 'Python', 'Cloud Architecture'],
    status: 'In Progress',
    category: 'AI/ML & Cloud',
    company: 'Roche',
  },
  {
    title: 'Enterprise Multi-Cloud Observability Platform',
    description: 'Architected and rolled out observability across a multi-cloud enterprise estate spanning AWS, Azure, OpenShift, Kubernetes workloads, SaaS platforms, and third-party tools. Automated Datadog and Logz.io using Terraform and reusable automation modules.',
    tech: ['Terraform', 'Datadog', 'Logz.io', 'Kubernetes', 'Multi-Cloud', 'AWS', 'Azure'],
    status: 'Production',
    category: 'DevOps & Observability',
    company: 'Globant',
  },
  {
    title: 'SAP Hybris Infrastructure for Global Cruise Line',
    description: 'Led DevOps delivery for SAP Hybris infrastructure supporting a microservices-based Java application deployed on Kubernetes. Built automated CI/CD pipelines and analyzed migration options toward SAP Commerce Cloud.',
    tech: ['SAP Hybris', 'Kubernetes', 'CI/CD', 'Terraform', 'AWS'],
    status: 'Production',
    category: 'Enterprise Infrastructure',
    company: 'Globant',
  },
  {
    title: 'Cloud Migration - GBP 40B+ Pensions & Annuity Platform',
    description: 'Led cloud automation and migration of a business-critical UK pensions and annuity platform from private cloud to AWS, supporting 22M+ policies. Delivered one-click deployment using Packer, Terraform, Vault, Jenkins, and blue-green deployment patterns.',
    tech: ['AWS', 'Terraform', 'Jenkins', 'Packer', 'Vault', 'Kubernetes', 'CI/CD'],
    status: 'Production',
    category: 'Cloud Migration',
    company: 'Wipro',
  },
  {
    title: 'VCash - Virtual Cash & Transaction System',
    description: 'Developed VCash, a virtual cash and online transaction system for agencies, agents, and affiliates of large-scale online travel agencies using C#/.NET and WCF SOAP services.',
    tech: ['C#/.NET', 'Microservices', 'High Availability', 'Payment Systems', 'WCF'],
    status: 'Production',
    category: 'FinTech',
    company: 'Tavisca',
  },
  {
    title: 'Vexiere - Identity & Access Management',
    description: 'Designed and automated deployment of Vexiere, an identity, access control, and profile management platform aligned with PCI, OAuth, and OpenID standards for enterprise travel platform.',
    tech: ['Identity Management', 'SSO', 'OAuth', 'OpenID', 'PCI', 'Security'],
    status: 'Production',
    category: 'Security & Identity',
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
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-deep-700 via-deep-600 to-deep-500">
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
                        <span className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-deep-600 to-deep-500">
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


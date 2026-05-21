'use client'

import { motion } from 'framer-motion'
import { Cloud, Code, Settings, Database, Shield, Brain, Bot, Lock } from 'lucide-react'

const skillCategories = [
  {
    icon: Bot,
    title: 'Applied AI / LLM Systems',
    skills: ['LangGraph & LangChain', 'Claude, MCP & AI Agents', 'RAG & Vector Databases', 'Agentic Workflows & Tool Use', 'AWS Bedrock & SageMaker', 'MLOps, MLFlow & W&B', 'Prompt Engineering & System Design'],
    color: 'from-deep-600 to-deep-500',
  },
  {
    icon: Settings,
    title: 'Production Engineering',
    skills: ['Python & APIs', 'Docker & Kubernetes', 'Terraform & GitOps', 'GitLab CI/CD & Jenkins', 'Tekton & ArgoCD', 'Reliability & DR Engineering'],
    color: 'from-green-500 to-green-600',
  },
  {
    icon: Lock,
    title: 'Responsible AI / Reliability',
    skills: ['LLM Evaluation & Evals', 'Guardrails & Safety Gates', 'Traceable Evidence Artifacts', 'Auditability & Checkpointing', 'Secure API Orchestration', 'Regulated Data Workflows'],
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: Cloud,
    title: 'Cloud & Data Platforms',
    skills: ['AWS (7x Certified)', 'GCP & Azure', 'Neptune GraphDB & OpenSearch', 'Snowflake & PostgreSQL', 'OpenMetadata & Unity Catalog', 'QuickSight & DataSync'],
    color: 'from-orange-500 to-orange-600',
  },
  {
    icon: Shield,
    title: 'Monitoring & Observability',
    skills: ['Datadog', 'Logz.io & ELK Stack', 'Grafana', 'CloudWatch', 'Enterprise Telemetry', 'Multi-Cloud Monitoring'],
    color: 'from-red-500 to-red-600',
  },
  {
    icon: Code,
    title: 'Programming & Tools',
    skills: ['Python', 'Shell/Bash', 'C# / .NET', 'TypeScript', 'GraphQL & REST APIs', 'Git & Bitbucket'],
    color: 'from-pink-500 to-pink-600',
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Very subtle football field pattern background */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent 49px,rgba(34,197,94,0.2) 49px,rgba(34,197,94,0.2) 50px)] bg-[size:50px_50px]"></div>
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent 49px,rgba(34,197,94,0.2) 49px,rgba(34,197,94,0.2) 50px)] bg-[size:50px_50px]"></div>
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
            ⚽ Technical Skills
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-deep-700 via-deep-600 to-deep-500">
              Core Competencies
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Expertise across AI systems, cloud platforms, production engineering, and responsible AI
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6"
              >
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${category.color} mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{category.title}</h3>
                <ul className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="flex items-center text-gray-700">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-3 flex-shrink-0"></span>
                      <span className="text-sm">{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 bg-white rounded-xl shadow-lg p-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Additional Expertise
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Multi-Agent Orchestration',
              'Agent Routing & Delegation',
              'Evidence Schemas & Artifact Contracts',
              'AI Gateway (Portkey)',
              'AgentCore',
              'Hydra/OmegaConf Configuration',
              'Infrastructure Automation (Packer, Vault)',
              'Solutions Architecture',
            ].map((skill, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}


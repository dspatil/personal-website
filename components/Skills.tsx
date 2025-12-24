'use client'

import { motion } from 'framer-motion'
import { Cloud, Code, Settings, Database, Shield, Brain } from 'lucide-react'

const skillCategories = [
  {
    icon: Cloud,
    title: 'Cloud Platforms',
    skills: ['AWS (7x Certified)', 'GCP', 'Azure', 'Multi-Cloud Architecture'],
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Settings,
    title: 'DevOps Tools',
    skills: ['Kubernetes', 'Docker', 'Terraform', 'Jenkins', 'Tekton', 'ArgoCD', 'GitOps'],
    color: 'from-green-500 to-green-600',
  },
  {
    icon: Code,
    title: 'Programming',
    skills: ['Python', 'Shell/Bash', 'PowerShell', 'C#', 'Java', 'TypeScript'],
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: Database,
    title: 'Databases & Data',
    skills: ['MongoDB', 'Redis', 'DynamoDB', 'PostgreSQL', 'Snowflake', 'NeptuneDB'],
    color: 'from-orange-500 to-orange-600',
  },
  {
    icon: Shield,
    title: 'Monitoring & Security',
    skills: ['Datadog', 'ELK Stack', 'Grafana', 'LogzIO', 'CloudWatch', 'WAF'],
    color: 'from-red-500 to-red-600',
  },
  {
    icon: Brain,
    title: 'AI/ML & Automation',
    skills: ['AWS SageMaker', 'MLFlow', 'Neptune.AI', 'Weights & Biases', 'AWS Bedrock', 'AWS Generative AI'],
    color: 'from-pink-500 to-pink-600',
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-green-50 via-white to-green-50 relative overflow-hidden">
      {/* Football field pattern background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent 49px,rgba(34,197,94,0.3) 49px,rgba(34,197,94,0.3) 50px)] bg-[size:50px_50px]"></div>
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent 49px,rgba(34,197,94,0.3) 49px,rgba(34,197,94,0.3) 50px)] bg-[size:50px_50px]"></div>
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
            ⚽ Technical Skills
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600">
              Core Competencies
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Expertise across the full spectrum of cloud, DevOps, and automation technologies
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
              'Configuration Management (Ansible, Chef, Puppet)',
              'Infrastructure Automation (Packer, Vault)',
              'Version Control (Git, Bitbucket)',
              'API Development (GraphQL, REST)',
              'CI/CD Pipeline Design',
              'Cost Optimization',
              'Security Best Practices',
              'Observability & Monitoring',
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


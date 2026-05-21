import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Deepak Patil | AI Systems & Cloud Platform Architect',
  description: '13.8+ years designing AI systems, cloud platforms, and production-grade solutions. Gen AI & MLOps Engineer specializing in multi-agent LLM orchestration, LangGraph, and enterprise cloud architecture. 7x AWS Certified.',
  keywords: ['AI Systems Architect', 'Cloud Platform', 'Gen AI', 'MLOps', 'LangGraph', 'LangChain', 'AWS', 'Kubernetes', 'Terraform', 'Multi-Agent LLM', 'DevOps'],
  authors: [{ name: 'Deepak Shivaji Patil' }],
  openGraph: {
    title: 'Deepak Patil | AI Systems & Cloud Platform Architect',
    description: '13.8+ years designing AI systems, cloud platforms, and production-grade solutions. Gen AI & MLOps Engineer.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  )
}


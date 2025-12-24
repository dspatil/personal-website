import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Deepak Patil | DevOps & Cloud Architect',
  description: '13+ years of expertise in DevOps, Cloud Infrastructure, and Automation. 7x AWS Certified professional specializing in scalable, enterprise-grade cloud solutions.',
  keywords: ['DevOps', 'Cloud Architect', 'AWS', 'Kubernetes', 'Terraform', 'CI/CD', 'AI/ML'],
  authors: [{ name: 'Deepak Shivaji Patil' }],
  openGraph: {
    title: 'Deepak Patil | DevOps & Cloud Architect',
    description: '13+ years of expertise in DevOps, Cloud Infrastructure, and Automation',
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


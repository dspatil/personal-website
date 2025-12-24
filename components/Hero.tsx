'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { ArrowDown, Linkedin, Mail, Phone, BookOpen } from 'lucide-react'
import Image from 'next/image'

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900"
      style={{
        background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(34, 197, 94, 0.1) 0%, transparent 50%), linear-gradient(to bottom right, #0f172a, #1e3a8a, #0f172a)`
      }}
    >
      {/* Animated gradient mesh background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Animated grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>

      {/* Interactive 3D Football Field Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <motion.div
          className="absolute inset-0"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 2, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {/* Football field grid */}
          <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent 49px,rgba(34,197,94,0.2) 49px,rgba(34,197,94,0.2) 50px)] bg-[size:50px_50px]"></div>
          <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent 49px,rgba(34,197,94,0.2) 49px,rgba(34,197,94,0.2) 50px)] bg-[size:50px_50px]"></div>
          
          {/* Subtle center circle - no animation */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-2 border-green-400/10 rounded-full"></div>
          
          {/* Center line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-green-400/20 transform -translate-y-1/2"></div>
          
          {/* Goal posts */}
          <div className="absolute top-1/2 left-0 w-32 h-24 border-2 border-green-400/20 transform -translate-y-1/2 -translate-x-16"></div>
          <div className="absolute top-1/2 right-0 w-32 h-24 border-2 border-green-400/20 transform -translate-y-1/2 translate-x-16"></div>
        </motion.div>
      </div>

      {/* Animated spotlight effect following mouse */}
      <motion.div
        className="absolute w-96 h-96 rounded-full bg-gradient-radial from-green-400/20 via-green-400/10 to-transparent blur-3xl pointer-events-none"
        animate={{
          x: `${mousePosition.x}%`,
          y: `${mousePosition.y}%`,
        }}
        transition={{
          type: 'spring',
          stiffness: 50,
          damping: 20,
        }}
        style={{
          left: '-12rem',
          top: '-12rem',
        }}
      />

      {/* Floating particles and football balls */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => {
          const randomX = Math.random() * 100
          const randomY = Math.random() * 100
          const randomDuration = Math.random() * 10 + 10
          return (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full opacity-30"
              initial={{
                x: `${randomX}%`,
                y: `${randomY}%`,
              }}
              animate={{
                y: [`${randomY}%`, `${(randomY + 20) % 100}%`],
                x: [`${randomX}%`, `${(randomX + 10) % 100}%`],
              }}
              transition={{
                duration: randomDuration,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />
          )
        })}
        
        {/* Multiple animated football balls with different paths */}
        {[...Array(4)].map((_, i) => {
          const paths = [
            { x: [20, 30, 20], y: [20, 15, 20] },
            { x: [80, 75, 80], y: [80, 75, 80] },
            { x: [50, 55, 50], y: [60, 55, 60] },
            { x: [10, 15, 10], y: [70, 65, 70] },
          ]
          return (
            <motion.div
              key={`ball-${i}`}
              className="absolute w-10 h-10 md:w-12 md:h-12"
              initial={{
                x: `${paths[i].x[0]}%`,
                y: `${paths[i].y[0]}%`,
                opacity: 0.2,
              }}
              animate={{
                x: paths[i].x.map(x => `${x}%`),
                y: paths[i].y.map(y => `${y}%`),
                rotate: [0, 360, 720],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 15 + i * 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <div className="w-full h-full bg-gradient-to-br from-white via-gray-200 to-gray-300 rounded-full border-2 border-gray-400 relative overflow-hidden shadow-lg">
                {/* Football pattern */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-6 h-6 md:w-7 md:h-7 border-2 border-gray-500 rounded-full"></div>
                </div>
                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-500"></div>
                <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-500"></div>
                {/* Shine effect */}
                <div className="absolute top-2 left-2 w-3 h-3 bg-white/50 rounded-full blur-sm"></div>
              </div>
            </motion.div>
          )
        })}

        {/* Particle burst effects */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-2 h-2 bg-green-400 rounded-full"
            initial={{
              x: '50%',
              y: '50%',
              opacity: 0,
            }}
            animate={{
              x: `${50 + (Math.random() - 0.5) * 100}%`,
              y: `${50 + (Math.random() - 0.5) * 100}%`,
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: 'easeOut',
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6"
            >
              {/* Creative animated name introduction */}
              <div className="mb-6">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="mb-2"
                >
                  <motion.span
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="text-3xl md:text-4xl lg:text-5xl text-white/80 font-light"
                  >
                    Hey there! 👋
                  </motion.span>
                </motion.div>
                
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-5xl md:text-7xl lg:text-8xl font-bold mb-2 leading-tight"
                >
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="text-white block"
                  >
                    I&apos;m
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.7, type: "spring", bounce: 0.4 }}
                    className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400"
                  >
                    Deepak Patil
                  </motion.span>
                </motion.h1>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-8"
            >
              {/* Animated role title */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                className="mb-6"
              >
                <motion.h2
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 1.0 }}
                  className="text-2xl md:text-3xl lg:text-4xl font-semibold text-white/90 mb-4"
                >
                  <motion.span
                    animate={{ 
                      backgroundPosition: ['0%', '100%', '0%'],
                    }}
                    transition={{ 
                      duration: 3, 
                      repeat: Infinity,
                      ease: 'linear'
                    }}
                    className="inline-block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent bg-[length:200%_auto]"
                  >
                    DevOps & Cloud Architect
                  </motion.span>
                </motion.h2>
              </motion.div>

              {/* Animated taglines */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.1 }}
                className="mb-6 space-y-3"
              >
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                  className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
                >
                  <motion.span
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="inline-block mr-2 text-2xl"
                  >
                    ⚽
                  </motion.span>
                  <span className="font-medium">13+ years</span> of expertise in DevOps, Cloud Infrastructure, and Automation
                </motion.p>
                
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 1.4 }}
                  className="text-base md:text-lg text-green-300/90 mt-3 max-w-2xl mx-auto lg:mx-0 font-medium flex items-center gap-2"
                >
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-xl"
                  >
                    🎯
                  </motion.span>
                  When I&apos;m not architecting cloud solutions, you&apos;ll find me on the football pitch!
                </motion.p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap justify-center lg:justify-start gap-4 mb-12"
            >
              <motion.a
                href="https://linkedin.com/in/dpatil1410"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:from-blue-500 hover:to-cyan-500 transition-all shadow-lg hover:shadow-xl hover:shadow-cyan-500/50"
              >
                <Linkedin size={20} />
                LinkedIn
              </motion.a>
              <motion.a
                href="mailto:inbox.dpatil@gmail.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md text-white border-2 border-white/20 rounded-xl hover:bg-white/20 transition-all shadow-lg hover:shadow-xl"
              >
                <Mail size={20} />
                Email
              </motion.a>
              <motion.a
                href="tel:+919021284186"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md text-white border-2 border-white/20 rounded-xl hover:bg-white/20 transition-all shadow-lg hover:shadow-xl"
              >
                <Phone size={20} />
                Call
              </motion.a>
              <motion.a
                href="https://dspatil.medium.com/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md text-white border-2 border-white/20 rounded-xl hover:bg-white/20 transition-all shadow-lg hover:shadow-xl"
              >
                <BookOpen size={20} />
                Medium
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex justify-center lg:justify-start"
            >
              <motion.a
                href="#about"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-white/80 hover:text-white transition-colors"
              >
                <ArrowDown size={32} />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right side - Photo with creative effects */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glowing orb behind photo */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
              
              {/* Photo container with glassmorphism */}
              <motion.div
                initial={{ scale: 0.8, rotateY: -15 }}
                animate={{ scale: 1, rotateY: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="relative w-80 h-80 md:w-96 md:h-96 rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl backdrop-blur-sm bg-white/5"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Profile Photo */}
                <Image
                  src="/images/profile.jpg"
                  alt="Deepak Patil - DevOps & Cloud Architect"
                  fill
                  className="object-cover object-center"
                  priority
                  sizes="(max-width: 768px) 320px, 384px"
                />
              </motion.div>

              {/* Floating badges */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="absolute -top-4 -right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full shadow-lg backdrop-blur-md border border-white/20"
              >
                <span className="text-sm font-bold">13+ Years</span>
              </motion.div>
              
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  )
}


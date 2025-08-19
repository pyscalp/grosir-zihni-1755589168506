import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative bg-gradient-to-r from-primary to-secondary text-white py-24 md:py-32 flex items-center justify-center text-center overflow-hidden"
      style={{ minHeight: '60vh' }}
    >
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('/images/hero_bg.svg')", backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
      <div className="relative z-10 container mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
        >
          Solusi Grosir Terpercaya untuk Bisnis Anda
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-lg md:text-xl mb-8 max-w-2xl mx-auto"
        >
          Dapatkan produk berkualitas tinggi dengan harga kompetitif untuk memenuhi kebutuhan stok usaha Anda.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <Link
            to="/contact"
            className="bg-accent hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 shadow-lg"
          >
            Hubungi Kami Sekarang
          </Link>
        </motion.div>
      </div>
    </motion.section>
  )
}

export default Hero
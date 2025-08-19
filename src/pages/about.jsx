import React from 'react'
import { motion } from 'framer-motion'
import { Users, Building, Check } from 'lucide-react'
import SectionHeader from '../components/sectionheader'

const About = () => {
  return (
    <div className="about-page container mx-auto px-4 py-16">
      <SectionHeader
        title="Tentang Grosir Zihni"
        subtitle="Membangun Kemitraan yang Kuat dan Berkelanjutan"
      />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16"
      >
        <div className="md:order-2">
          <img
            src="/images/building.svg" // Placeholder image for about section
            alt="Grosir Zihni Building"
            className="rounded-lg shadow-xl w-full h-auto object-cover"
          />
        </div>
        <div className="md:order-1 text-gray-700 leading-relaxed">
          <h3 className="text-3xl font-semibold text-primary mb-4">Siapa Kami?</h3>
          <p className="mb-4">
            Grosir Zihni didirikan dengan visi untuk menjadi penyedia grosir terdepan yang berfokus pada kualitas, efisiensi, dan kepuasan pelanggan. Sejak awal, kami telah berkomitmen untuk membangun hubungan jangka panjang dengan para mitra bisnis kami, membantu mereka tumbuh dan berkembang.
          </p>
          <p className="mb-4">
            Kami percaya bahwa kesuksesan Anda adalah kesuksesan kami. Oleh karena itu, kami terus berinovasi dalam layanan dan memperluas jangkauan produk untuk memenuhi dinamika pasar yang terus berubah.
          </p>
        </div>
      </motion.div>

      <section className="bg-gray-50 rounded-lg p-8 shadow-inner">
        <SectionHeader
          title="Nilai-nilai Kami"
          subtitle="Prinsip yang Memandu Setiap Langkah Kami"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-6 bg-white rounded-lg shadow-md"
          >
            <Users size={48} className="text-accent mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-primary mb-2">Kemitraan</h4>
            <p className="text-gray-600">Kami membangun hubungan yang kuat dan saling menguntungkan dengan pelanggan dan pemasok.</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="p-6 bg-white rounded-lg shadow-md"
          >
            <Building size={48} className="text-accent mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-primary mb-2">Kualitas</h4>
            <p className="text-gray-600">Kami hanya menyediakan produk terbaik yang telah melalui proses seleksi ketat.</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="p-6 bg-white rounded-lg shadow-md"
          >
            <Check size={48} className="text-accent mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-primary mb-2">Integritas</h4>
            <p className="text-gray-600">Beroperasi dengan transparansi dan etika bisnis yang tinggi dalam setiap transaksi.</p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default About
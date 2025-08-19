import React from 'react'
import { motion } from 'framer-motion'
import { Package, Truck, Users, CreditCard } from 'lucide-react'
import SectionHeader from '../components/sectionheader'

const Services = () => {
  const servicesList = [
    {
      icon: Package,
      title: 'Pembelian Grosir Skala Besar',
      description: 'Kami melayani pembelian dalam jumlah besar untuk berbagai jenis produk, memastikan ketersediaan stok yang Anda butuhkan.',
    },
    {
      icon: Truck,
      title: 'Pengiriman Cepat & Aman',
      description: 'Layanan pengiriman yang efisien dan terpercaya langsung ke lokasi bisnis Anda, menjamin produk tiba dalam kondisi prima.',
    },
    {
      icon: Users,
      title: 'Layanan Pelanggan Personal',
      description: 'Tim kami siap membantu Anda dengan pertanyaan, pemesanan, dan solusi yang disesuaikan dengan kebutuhan unik bisnis Anda.',
    },
    {
      icon: CreditCard,
      title: 'Fleksibilitas Pembayaran',
      description: 'Kami menawarkan berbagai opsi pembayaran yang memudahkan transaksi grosir Anda, termasuk termin pembayaran tertentu.',
    },
  ]

  return (
    <div className="services-page container mx-auto px-4 py-16">
      <SectionHeader
        title="Layanan Kami"
        subtitle="Solusi Lengkap untuk Kebutuhan Grosir Bisnis Anda"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {servicesList.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="bg-white rounded-lg shadow-lg p-8 flex flex-col items-center text-center transform hover:scale-105 transition-transform duration-300"
          >
            <service.icon size={64} className="text-accent mb-6" />
            <h3 className="text-2xl font-semibold text-primary mb-4">{service.title}</h3>
            <p className="text-gray-700 leading-relaxed">{service.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="bg-primary text-white rounded-lg p-10 mt-16 text-center shadow-xl"
      >
        <h3 className="text-3xl font-bold mb-4">Siap Memulai Kemitraan?</h3>
        <p className="text-lg mb-6">
          Jangan ragu untuk menghubungi kami untuk konsultasi gratis atau penawaran khusus.
        </p>
        <Link
          to="/contact"
          className="bg-accent hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300 shadow-lg"
        >
          Hubungi Kami
        </Link>
      </motion.div>
    </div>
  )
}

export default Services
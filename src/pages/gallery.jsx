import React from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '../components/sectionheader'

const Gallery = () => {
  const products = [
    { id: 1, image: '/images/product1.svg', name: 'Produk Elektronik' },
    { id: 2, image: '/images/product2.svg', name: 'Kebutuhan Rumah Tangga' },
    { id: 3, image: '/images/product3.svg', name: 'Alat Tulis Kantor' },
    { id: 4, image: '/images/product4.svg', name: 'Perlengkapan Olahraga' },
    { id: 5, image: '/images/product5.svg', name: 'Produk Kecantikan' },
    { id: 6, image: '/images/product6.svg', name: 'Makanan & Minuman' },
    { id: 7, image: '/images/product1.svg', name: 'Peralatan Dapur' },
    { id: 8, image: '/images/product2.svg', name: 'Mainan Anak' },
    { id: 9, image: '/images/product3.svg', name: 'Pakaian & Aksesoris' },
  ]

  return (
    <div className="gallery-page container mx-auto px-4 py-16">
      <SectionHeader
        title="Galeri Produk"
        subtitle="Jelajahi Berbagai Kategori Produk Unggulan Kami"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover p-4"
            />
            <div className="p-4 text-center">
              <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-center mt-16"
      >
        <p className="text-lg text-gray-700 mb-6">
          Tidak menemukan produk yang Anda cari? Hubungi kami untuk ketersediaan produk khusus.
        </p>
        <Link
          to="/contact"
          className="bg-primary hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-colors duration-300 shadow-lg"
        >
          Minta Penawaran
        </Link>
      </motion.div>
    </div>
  )
}

export default Gallery
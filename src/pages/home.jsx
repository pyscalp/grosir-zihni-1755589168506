import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Hero from '../components/hero'
import ProductCard from '../components/productcard'
import SectionHeader from '../components/sectionheader'

const Home = () => {
  const featuredProducts = [
    { id: 1, image: '/images/product1.svg', name: 'Produk Elektronik', description: 'Berbagai macam perangkat elektronik terbaru.' },
    { id: 2, image: '/images/product2.svg', name: 'Kebutuhan Rumah Tangga', description: 'Perlengkapan rumah tangga esensial.' },
    { id: 3, image: '/images/product3.svg', name: 'Alat Tulis Kantor', description: 'Peralatan kantor lengkap untuk produktivitas.' },
  ]

  return (
    <div className="home-page">
      <Hero />

      <section className="container mx-auto px-4 py-16">
        <SectionHeader
          title="Tentang Grosir Zihni"
          subtitle="Mitra Terpercaya untuk Kebutuhan Grosir Anda"
        />
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto text-lg text-gray-700 leading-relaxed"
        >
          <p className="mb-4">
            Grosir Zihni adalah distributor grosir terkemuka yang menyediakan berbagai macam produk berkualitas tinggi untuk bisnis Anda. Kami memahami pentingnya pasokan yang stabil dan harga yang kompetitif dalam menjalankan usaha.
          </p>
          <p className="mb-6">
            Dengan jaringan pemasok yang luas dan layanan pelanggan yang responsif, kami siap menjadi mitra strategis Anda dalam mencapai kesuksesan.
          </p>
          <Link
            to="/about"
            className="bg-secondary hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-md transition-colors duration-300"
          >
            Pelajari Lebih Lanjut
          </Link>
        </motion.div>
      </section>

      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Produk Unggulan Kami"
            subtitle="Pilihan Terbaik untuk Bisnis Anda"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                image={product.image}
                name={product.name}
                description={product.description}
              />
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link
              to="/gallery"
              className="bg-accent hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full transition-colors duration-300"
            >
              Lihat Semua Produk
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home
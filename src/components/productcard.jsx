import React from 'react'
import { motion } from 'framer-motion'

const ProductCard = ({ image, name, description }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300"
    >
      <img src={image} alt={name} className="w-full h-48 object-cover p-4" />
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{name}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
        <button className="mt-4 bg-primary text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-300">
          Lihat Detail
        </button>
      </div>
    </motion.div>
  )
}

export default ProductCard
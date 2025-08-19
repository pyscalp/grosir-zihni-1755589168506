import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin } from 'lucide-react'
import SectionHeader from '../components/sectionheader'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In a real application, you would send this data to a backend server.
    // For this example, we'll just log it and reset the form.
    console.log('Form submitted:', formData)
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="contact-page container mx-auto px-4 py-16">
      <SectionHeader
        title="Hubungi Kami"
        subtitle="Kami Siap Membantu Kebutuhan Grosir Anda"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-lg shadow-lg p-8"
        >
          <h3 className="text-2xl font-bold text-primary mb-6">Kirim Pesan kepada Kami</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Nama Anda"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="email@example.com"
                required
              />
            </div>
            <div>
              <label htmlFor="subject" className="block text-gray-700 text-sm font-bold mb-2">
                Subjek
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Subjek Pesan"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-gray-700 text-sm font-bold mb-2">
                Pesan Anda
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="6"
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Tulis pesan Anda di sini..."
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="bg-accent hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-md transition-colors duration-300 w-full"
            >
              Kirim Pesan
            </button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="bg-secondary text-white rounded-lg shadow-lg p-8 flex flex-col justify-center"
        >
          <h3 className="text-2xl font-bold text-accent mb-6">Informasi Kontak</h3>
          <ul className="space-y-6 text-lg">
            <li className="flex items-center gap-4">
              <Mail size={28} className="text-accent" />
              <div>
                <span className="font-semibold">Email:</span>
                <p>info@grosirzihni.com</p>
              </div>
            </li>
            <li className="flex items-center gap-4">
              <Phone size={28} className="text-accent" />
              <div>
                <span className="font-semibold">Telepon:</span>
                <p>+62 812-3456-7890</p>
              </div>
            </li>
            <li className="flex items-center gap-4">
              <MapPin size={28} className="text-accent" />
              <div>
                <span className="font-semibold">Alamat:</span>
                <p>Jl. Contoh No. 123, RT 01/RW 02,</p>
                <p>Kel. Sejahtera, Kec. Makmur,</p>
                <p>Kota Contoh, 12345, Indonesia</p>
              </div>
            </li>
          </ul>
          <div className="mt-8">
            <h4 className="text-xl font-bold text-accent mb-4">Jam Operasional</h4>
            <p>Senin - Jumat: 08:00 - 17:00 WIB</p>
            <p>Sabtu: 08:00 - 12:00 WIB</p>
            <p>Minggu: Tutup</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Contact
import React from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-secondary text-white py-8 mt-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4 text-accent">Grosir Zihni</h3>
          <p className="text-sm">
            Solusi grosir terpercaya untuk kebutuhan bisnis Anda. Kami berkomitmen menyediakan produk berkualitas dengan harga terbaik.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-4 text-accent">Kontak Kami</h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <Mail size={18} />
              <a href="mailto:info@grosirzihni.com" className="hover:underline">info@grosirzihni.com</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={18} />
              <a href="tel:+6281234567890" className="hover:underline">+62 812-3456-7890</a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={18} />
              <span>Jl. Contoh No. 123, Kota Contoh, Indonesia</span>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-4 text-accent">Jam Operasional</h3>
          <p className="text-sm">Senin - Jumat: 08:00 - 17:00 WIB</p>
          <p className="text-sm">Sabtu: 08:00 - 12:00 WIB</p>
          <p className="text-sm">Minggu: Tutup</p>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm">
        &copy; {new Date().getFullYear()} Grosir Zihni. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
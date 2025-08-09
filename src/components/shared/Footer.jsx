import React from 'react';
import { Phone, Compass, Facebook, Instagram, Globe, MessageSquare } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white text-brand-dark border-t border-gray-200">
      <div className="container mx-auto py-12 px-4">
        {/* Kontainer utama dengan border */}
        <div className="grid md:grid-cols-3 border border-gray-200">
          
          {/* Kolom 1: Jam Buka */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 p-8 md:border-r md:border-gray-200">
            <Phone size={36} className="text-gray-500 flex-shrink-0" />
            <div className="text-center md:text-left text-sm">
              <p>Mon-Sat 09.00-24.00</p>
              <p>Sunday 11.00-24.00</p>
            </div>
          </div>
          
          {/* Kolom 2: Alamat */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 p-8 md:border-r md:border-gray-200">
            <Compass size={36} className="text-gray-500 flex-shrink-0" />
            <div className="text-center md:text-left text-sm">
              <p>Jl. Prof. Dr. Suharso No.9B</p>
              <p>Purwokerto, Jawa Tengah 53113</p>
            </div>
          </div>

          {/* Kolom 3: Media Sosial */}
          <div className="flex items-center justify-center p-8">
            <div className="flex space-x-5">
              <a href="#" aria-label="Facebook" className="text-gray-500 hover:text-brand-dark transition-colors"><Facebook size={24} /></a>
              <a href="#" aria-label="Instagram" className="text-gray-500 hover:text-brand-dark transition-colors"><Instagram size={24} /></a>
              <a href="#" aria-label="Website" className="text-gray-500 hover:text-brand-dark transition-colors"><Globe size={24} /></a>
              <a href="#" aria-label="WhatsApp" className="text-gray-500 hover:text-brand-dark transition-colors"><MessageSquare size={24} /></a>
            </div>
          </div>

        </div>
      </div>
      
      {/* Bagian Copyright */}
      <div className="bg-gray-50 py-6">
        <p className="text-center text-gray-500 text-xs uppercase tracking-wider">
          COPYRIGHT © {new Date().getFullYear()} - SOCIETY COFFEE HOUSE
        </p>
      </div>
    </footer>
  );
};

export default Footer;

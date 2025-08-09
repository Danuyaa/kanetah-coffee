import React from 'react';
import aboutImage from '../../assets/images/aboutImage.jpg';

const About = () => {
  return (
    // Section utama dengan latar belakang putih dan teks gelap
    <section id="about" className="bg-white text-gray-800 py-32 px-4">
      <div className="container mx-auto">
        
        {/* Judul Halaman */}
        <div className="text-left mb-16 max-w-4xl mx-auto relative">
          <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-wider">
            About Us
          </h1>
          {/* Efek lingkaran dekoratif di belakang judul (warna diubah agar terlihat) */}
          <div className="absolute top-1/2 left-1/4 w-48 h-48 border-2 border-gray-200 rounded-full -translate-y-1/2 -translate-x-1/2 z-0"></div>
        </div>

        {/* Konten Utama: Layout dua kolom */}
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          
          {/* KIRI: Kolom Gambar */}
          <div className="w-full h-[500px]">
            <img 
              src={aboutImage} 
              // src={aboutImage} // Aktifkan ini setelah Anda mengimpor gambar
              alt="Mural di Kanetah Coffee" 
              className="w-full h-full object-cover" 
            />
          </div>

          {/* KANAN: Kolom Teks */}
          <div className="relative text-left">
            {/* Garis horizontal dekoratif (warna diubah agar terlihat) */}
            <div className="absolute top-2 -left-24 w-16 h-px bg-gray-300"></div>
            
            <h2 className="text-lg font-semibold uppercase tracking-widest text-gray-500 mb-4">
              INTRO
            </h2>
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p>
                Welcome to Society Coffee House, Purwokerto's original specialty coffee shop, proudly serving the community since 2015! From the moment we opened our doors, we've embraced the dynamic world of coffee, constantly evolving to bring you the best brews.
              </p>
              <p>
                We've mastered everything from coffee processing and roasting techniques to incorporating the latest espresso machines and brewing methods. Our passion doesn't end with coffee; our menu features a range of exciting non-coffee drinks and delicious food options, all crafted to elevate your coffee experience.
              </p>
              <p>
                Whether you're here for a quick pick-me-up or a cozy hangout, Society Coffee House is your go-to spot for all things coffee and beyond!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
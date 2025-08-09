import React from 'react';
import heroImage from '../../assets/images/heroImage.jpg';
// import heroImage from '../../assets/images/cafe-interior.jpg'; // <- GANTI DENGAN GAMBAR ANDA

const Hero = () => {
  return (
    <section 
      id="hero" 
      // PERBAIKAN: Atribut 'style' dipisahkan dari 'className'
      // Hapus 'bg-gray-800' jika Anda sudah menggunakan gambar latar
      style={{ backgroundImage: `url(${heroImage})` }}
      className="h-screen bg-cover bg-center flex items-center"
    >
      {/* Overlay Gelap */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10"></div>
      
      {/* Konten Teks */}
      <div className="relative z-20 container mx-auto px-4 text-left text-white">
        <div className="max-w-2xl">
          {/* Teks Judul Utama */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4 uppercase">
            It’s more than coffee, <br /> it’s the vibe that lingers
          </h1>
          
          {/* Teks Sub-judul */}
          <p className="text-lg md:text-xl mb-8 font-light">
            Di tempat yang nyaman, secangkir kopi bisa jadi penghubung antara cerita, tawa, dan momen berharga.
          </p>
          
          {/* Tombol "Our Menu" */}
          <a 
            href="#menu" 
            className="border-2 border-white text-white font-bold tracking-wider py-3 px-8 hover:bg-white hover:text-black transition-colors duration-300"
          >
            OUR MENU
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

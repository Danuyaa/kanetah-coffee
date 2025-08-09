import React from "react";
import baristaImage from "../../assets/images/barista.jpg"; // <- GANTI DENGAN GAMBAR ANDA

const AboutSection = () => {
  return (
    <section id="aboutSection" className="bg-brand-light py-24 px-4">
      <div className="container mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* KIRI: Kolom Teks */}
        <div className="relative text-left pl-20 pr-40">
          {/* Garis Vertikal & Lingkaran Dekoratif */}
          <div className="absolute top-0 left-0 h-full flex flex-col">
            <div className="w-px h-20 bg-gray-300"></div>
            {/* PERUBAHAN: SVG diganti dengan lingkaran sederhana */}
            <div className="w-8 h-8 rounded-full border-2 border-gray-300 my-4"></div>
          </div>

          <h2 className="text-4xl font-bold uppercase tracking-wider leading-relaxed text-brand-dark">In every sip of our coffee, you'll taste the stories we've brewed and the smiles we've shared</h2>
          <p className="mt-8 text-xs uppercase tracking-widest text-gray-400">Society Coffee House</p>
        </div>

        {/* KANAN: Kolom Gambar & Kartu */}
        <div className="relative">
          <img src={baristaImage} alt="Barista pouring latte art" className="w-lg h-[800px] object-cover left-1/2 transform -translate-x-1/2" />

          {/* Kartu Hitam di Atas Gambar */}
          <div className="absolute bg-black text-white p-8 md:p-12 shadow-2xl w-11/12 md:w-2/3 top-20 left-1/2 transform -translate-x-1/2 rounded-lg">
            <h3 className="text-2xl md:text-3xl font-extrabold uppercase tracking-wide leading-snug mb-6">Society Coffee House Purwokerto's Finest Specialty Coffee Haven</h3>

            <p className="text-gray-300 text-base leading-relaxed mb-8">
              Welcome to Society Coffee House, the first spot for specialty coffee in Purwokerto! Since 2015, we’ve been all about whipping up tasty coffee and food. Hit us up if you want to know more about our shop, our products, or just
              want to chat about coffee!
            </p>

            <a href="#contact" className="border border-gray-400 text-white px-6 py-3 uppercase tracking-wider text-sm font-semibold hover:bg-white hover:text-black transition-colors duration-300">
              Hit Us Up
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

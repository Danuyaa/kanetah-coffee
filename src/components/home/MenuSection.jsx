import React from 'react';
import menuBgImage from '../../assets/images/menuBgImage.jpg';

const MenuSection = () => {
  return (
    <section
      id="menu"
      style={{ backgroundImage: `url(${menuBgImage})` }}
      className="relative h-screen bg-cover bg-center flex items-center justify-center text-center"
    >
      {/* Konten Teks */}
      <div className="relative z-10 text-white">
        <h3 className="text-2xl md:text-3xl font-light tracking-widest text-gray-300">
          DELIGHTFUL
        </h3>
        <h2 className="text-6xl md:text-8xl font-bold uppercase tracking-wider">
          MENUS
        </h2>
      </div>
    </section>
  );
};

export default MenuSection;

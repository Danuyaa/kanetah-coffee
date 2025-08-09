import React, { useState } from 'react';
import { Link, NavLink as RouterNavLink } from 'react-router-dom';
import logo from '../../assets/images/logo.png'; // Pastikan path ini benar
import { MessageCircle, Menu, X } from 'lucide-react';

// Komponen NavLink kustom untuk efek underline
const CustomNavLink = ({ to, children }) => {
  return (
    <RouterNavLink
      to={to}
      className="relative uppercase text-sm tracking-wider text-gray-600 font-medium py-2 group transition-colors duration-300 hover:text-black"
    >
      {({ isActive }) => (
        <>
          {/* Teks link, menjadi lebih tebal saat aktif */}
          <span className={isActive ? 'text-black' : ''}>
            {children}
          </span>
          {/* Garis bawah animasi */}
          <span
            className={`absolute bottom-0 left-0 block w-full h-0.5 bg-black transition-transform duration-300 ease-out origin-center ${
              isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
            }`}
          />
        </>
      )}
    </RouterNavLink>
  );
};


const Header = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const navLinks = [
    { title: 'Home', path: '/' },
    { title: 'Menu', path: '/menu' },
    { title: 'About Us', path: '/about' },
  ];

  return (
    <>
      <header className="bg-zinc-200 shadow-sm fixed top-0 left-0 w-full z-50 border-b border-gray-200">
        {/* Container dibuat 'relative' untuk positioning navigasi */}
        <div className="container mx-auto flex justify-between items-center p-4 relative">
          
          {/* KIRI: Logo dan Nama Brand */}
          <div className="flex-1 flex justify-start">
            <Link to="/" className="flex items-center gap-3">
              <img src={logo} className="h-12 w-12" alt="Cafe Logo" />
              <h1 className="text-xl font-bold text-gray-800 hidden sm:block">Kanetah Coffee</h1>
            </Link>
          </div>

          {/* TENGAH: Navigasi Desktop (Diposisikan secara absolut di tengah) */}
          <nav className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <ul className="flex items-center space-x-12">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <CustomNavLink to={link.path}>{link.title}</CustomNavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* KANAN: Tombol Kontak (Desktop) dan Hamburger (Mobile) */}
          <div className="flex-1 flex justify-end items-center">
            <div className="hidden md:block">
              <a 
                href="https://wa.me/6285169936964?text=Halo,%20saya%20ingin%20bertanya%20tentang%20reservasi." 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 border border-gray-400 text-black text-xs uppercase tracking-wider py-2 px-4 rounded-full hover:bg-black hover:text-white transition-colors duration-300" 
              > 
                <MessageCircle size={16} /> 
                <span>Contact Us</span> 
              </a>
            </div>
            <div className="md:hidden">
              <button onClick={() => setSidebarOpen(true)} aria-label="Open Menu">
                <Menu size={28} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* --- Sidebar untuk Mobile (Tidak ada perubahan di sini) --- */}
      {isSidebarOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/60 z-[998]"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          ></div>
          <div
            className={`fixed top-0 right-0 h-full w-3/4 max-w-xs bg-zinc-100 z-[999] transform transition-transform duration-300 ease-in-out ${
              isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            <div className="p-5 flex flex-col h-full">
              <div className="flex justify-between items-center mb-10">
                <span className="font-bold text-lg">Menu</span>
                <button onClick={() => setSidebarOpen(false)} aria-label="Close Menu">
                  <X size={28} />
                </button>
              </div>
              <nav className="flex-grow">
                <ul className="flex flex-col space-y-6 text-lg">
                  {navLinks.map((link) => (
                    <li key={link.path}>
                      <RouterNavLink
                        to={link.path}
                        onClick={() => setSidebarOpen(false)}
                        className={({ isActive }) =>
                          `block py-2 ${isActive ? "font-bold text-green-800" : "text-gray-700"}`
                        }
                      >
                        {link.title}
                      </RouterNavLink>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-auto">
                 <a
                    href="https://wa.me/6285169936964?text=Halo,%20saya%20ingin%20bertanya%20tentang%20reservasi."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-green-700 text-white w-full text-sm uppercase tracking-wider py-3 px-4 rounded-full hover:bg-green-800 transition-colors duration-300"
                  >
                    <MessageCircle size={16} />
                    <span>Contact Us</span>
                  </a>
               </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Header;
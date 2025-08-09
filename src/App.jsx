import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Layout Utama
import Header from './components/shared/Header';
import Footer from './components/shared/Footer';

// Halaman-halaman
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import MenuPage from './pages/MenuPage';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      {/* pt-20 memberikan ruang untuk header yang fixed */}
      <main className="flex-grow pt-20">
        <Routes>
          {/* Rute untuk Halaman Utama (URL: "/") */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/menu" element={<MenuPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;

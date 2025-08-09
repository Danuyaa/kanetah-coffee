import React from 'react';

// Impor semua section dari folder 'components/home'
import Hero from '../components/home/Hero';
import AboutSection from '../components/home/AboutSection';
import MenuSection from '../components/home/MenuSection';
import MenuCategories from '../components/home/MenuCategories';
import Customers from '../components/home/Customers';
import Reviews from '../components/home/Reviews';

const Home = () => {
  return (
    <div>
      <Hero />
      <AboutSection />
      <MenuSection />
      <MenuCategories />
      <Customers />
      <Reviews />
    </div>
  );
};

export default Home;
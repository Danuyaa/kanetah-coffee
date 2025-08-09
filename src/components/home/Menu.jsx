import React, { useState } from 'react';

// --- PUSAT DATA MENU ---
// Anda bisa dengan mudah mengubah, menambah, atau mengurangi item menu di sini.
const menuData = {
  drinks: [
    {
      category: 'Kopi Susu',
      items: [
        { name: 'Caramel', price: '23k', image: 'https://placehold.co/400x400/C2A594/333333?text=Kopi+Susu' },
        { name: 'Hazelnut', price: '23k', image: 'https://placehold.co/400x400/C2A594/333333?text=Kopi+Susu' },
        { name: 'Vanilla', price: '23k', image: 'https://placehold.co/400x400/C2A594/333333?text=Kopi+Susu' },
        { name: 'Tiramisu', price: '23k', image: 'https://placehold.co/400x400/C2A594/333333?text=Kopi+Susu' },
        { name: 'Kopsu ABK', price: '20k', image: 'https://placehold.co/400x400/C2A594/333333?text=Kopi+Susu' },
        { name: 'Cafe Latte', price: '20k', image: 'https://placehold.co/400x400/C2A594/333333?text=Kopi+Susu' },
      ],
    },
    {
      category: 'Kopi Hitam',
      items: [
        { name: 'Americano', price: '18k', image: 'https://placehold.co/400x400/543A2A/FFFFFF?text=Kopi+Hitam' },
        { name: 'Manual Brew', price: '25k', image: 'https://placehold.co/400x400/543A2A/FFFFFF?text=Manual+Brew' },
        { name: 'Espresso', price: '10k', image: 'https://placehold.co/400x400/543A2A/FFFFFF?text=Espresso' },
      ],
    },
    {
      category: 'Powder Base',
      items: [
        { name: 'Greentea', price: '22k', image: 'https://placehold.co/400x400/88B04B/FFFFFF?text=Greentea' },
        { name: 'Redvelvet', price: '22k', image: 'https://placehold.co/400x400/A53939/FFFFFF?text=Red+Velvet' },
        { name: 'Chocolate', price: '22k', image: 'https://placehold.co/400x400/7B3F00/FFFFFF?text=Chocolate' },
        { name: 'Choco Hazelnut', price: '25k', image: 'https://placehold.co/400x400/7B3F00/FFFFFF?text=Choco' },
        { name: 'Choco Vanilla', price: '25k', image: 'https://placehold.co/400x400/7B3F00/FFFFFF?text=Choco' },
      ],
    },
    {
        category: 'Yakult Base',
        items: [
          { name: 'Green Apple', price: '20k', image: 'https://placehold.co/400x400/C7E8CA/333333?text=Yakult' },
          { name: 'Strawberry', price: '20k', image: 'https://placehold.co/400x400/FFC0CB/333333?text=Yakult' },
          { name: 'Lemon', price: '20k', image: 'https://placehold.co/400x400/FFF700/333333?text=Yakult' },
          { name: 'Lychee', price: '20k', image: 'https://placehold.co/400x400/F5F5DC/333333?text=Yakult' },
          { name: 'Mango', price: '20k', image: 'https://placehold.co/400x400/FFBF34/333333?text=Yakult' },
        ],
      },
    {
        category: 'Milkshake Base',
        items: [
          { name: 'Strawberry', price: '18k', image: 'https://placehold.co/400x400/FFC0CB/333333?text=Milkshake' },
          { name: 'Lychee', price: '18k', image: 'https://placehold.co/400x400/F5F5DC/333333?text=Milkshake' },
          { name: 'Mango', price: '18k', image: 'https://placehold.co/400x400/FFBF34/333333?text=Milkshake' },
          { name: 'Vanilla', price: '18k', image: 'https://placehold.co/400x400/F3E5AB/333333?text=Milkshake' },
        ],
      },
    {
      category: 'Minuman Lain',
      items: [
        { name: 'Summer Soda', price: '25k', image: 'https://placehold.co/400x400/ADD8E6/333333?text=Soda' },
        { name: 'Berry Spooky', price: '25k', image: 'https://placehold.co/400x400/A020F0/FFFFFF?text=Berry' },
        { name: 'Artisan Tea', price: '18k', image: 'https://placehold.co/400x400/FFDAB9/333333?text=Tea' },
        { name: 'Lemon Tea', price: '18k', image: 'https://placehold.co/400x400/FFDAB9/333333?text=Tea' },
        { name: 'Lychee Tea', price: '18k', image: 'https://placehold.co/400x400/FFDAB9/333333?text=Tea' },
      ],
    },
  ],
  food: [
    {
      category: 'Makanan & Snack',
      items: [
        { name: 'Bakmie Karet Pangsit/Bakso', price: '17k', image: 'https://placehold.co/400x400/F5DEB3/333333?text=Bakmie' },
        { name: 'Bakmie Karet Komplit', price: '22k', image: 'https://placehold.co/400x400/F5DEB3/333333?text=Bakmie' },
        { name: 'Pangsit Chilli Oil', price: '17k', image: 'https://placehold.co/400x400/F5DEB3/333333?text=Pangsit' },
        { name: 'Bakmi Karet Chili Oil', price: '20k', image: 'https://placehold.co/400x400/F5DEB3/333333?text=Bakmie' },
      ],
    },
  ],
};


const Menu = () => {
  const [activeTab, setActiveTab] = useState('drinks'); // 'drinks' atau 'food'

  const activeButtonStyle = "bg-gray-800 text-white";
  const inactiveButtonStyle = "bg-gray-200 text-gray-700 hover:bg-gray-300";

  // Fungsi untuk render satu kategori menu
  const renderCategory = (categoryGroup) => (
    <div key={categoryGroup.category} className="mb-12">
      <h2 className="text-3xl font-bold tracking-wider text-center mb-8 uppercase border-b-2 border-gray-200 pb-4">
        {categoryGroup.category}
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categoryGroup.items.map((item) => (
          <div key={item.name} className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
            <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
            <div className="p-4 text-center">
              <h3 className="text-xl font-semibold text-gray-800">{item.name}</h3>
              <p className="text-gray-600 mt-2">{item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section id="menu" className="bg-gray-50 py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 uppercase">Our Menu</h1>
          <p className="text-gray-600 mt-4 text-lg">Pilihan terbaik dari biji kopi dan bahan berkualitas.</p>
        </div>

        {/* Tombol Navigasi Tab */}
        <div className="flex justify-center space-x-4 mb-12">
          <button
            onClick={() => setActiveTab('drinks')}
            className={`px-6 py-2 font-semibold rounded-full transition-colors duration-300 ${activeTab === 'drinks' ? activeButtonStyle : inactiveButtonStyle}`}
          >
            Minuman
          </button>
          <button
            onClick={() => setActiveTab('food')}
            className={`px-6 py-2 font-semibold rounded-full transition-colors duration-300 ${activeTab === 'food' ? activeButtonStyle : inactiveButtonStyle}`}
          >
            Makanan & Snack
          </button>
        </div>

        {/* Konten Menu */}
        <div>
          {activeTab === 'drinks' && menuData.drinks.map(renderCategory)}
          {activeTab === 'food' && menuData.food.map(renderCategory)}
        </div>
      </div>
    </section>
  );
};

export default Menu;
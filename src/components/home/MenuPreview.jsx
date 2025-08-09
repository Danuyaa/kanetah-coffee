import React from 'react';

const menuItems = [
  { name: 'Espresso', description: 'Rich and aromatic single shot.', price: '25K' },
  { name: 'Cappuccino', description: 'Espresso with steamed milk foam.', price: '30K' },
  { name: 'Matcha Latte', description: 'Premium green tea with milk.', price: '32K' },
  { name: 'Butter Croissant', description: 'Flaky and buttery classic pastry.', price: '22K' },
];

const MenuPreview = () => {
  return (
    <section id="menu" className="bg-gray-50 py-20 px-4">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10 text-gray-800">Our Signature Menu</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuItems.map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow text-left">
              <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
              <p className="text-gray-500 my-2 text-sm">{item.description}</p>
              <p className="text-lg font-semibold text-brand-brown mt-4">{item.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuPreview;
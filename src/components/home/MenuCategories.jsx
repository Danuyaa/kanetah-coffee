import React from "react";

// Import gambar
import coffeeImage from "../../assets/images/coffee.jpg";
import foodSnackImage from "../../assets/images/foodSnackImage.jpg";
import { Coffee, Utensils } from "lucide-react";

const MenuCategories = () => {
  const categories = [
    {
      title: "Coffee",
      description: "Discover our diverse coffee menu with top-notch quality! Dari classic espresso hingga creamy lattes...",
      image: coffeeImage,
      icon: <Coffee size={40} />, // icon Lucide
      link: "#menu",
    },
    {
      title: "Makanan & Snack",
      description: "Nikmati berbagai pilihan makanan dan snack lezat — dari nasi goreng, ayam goreng, hingga camilan ringan seperti risoles dan keripik...",
      image: foodSnackImage,
      icon: <Utensils size={40} />, // icon Lucide
      link: "#menu",
    },
  ];

  return (
    <section className="bg-[#FAF7F2] py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((cat, index) => (
          <a key={index} href={cat.link} className="relative group overflow-hidden rounded-md cursor-pointer">
            {/* Gambar */}
            <img src={cat.image} alt={cat.title} className="w-full h-[500px] object-cover transition-transform duration-500 group-hover:scale-110" />

            {/* Overlay gelap */}
            <div className="absolute inset-0 bg-black/50 transition-opacity duration-500 opacity-0 group-hover:opacity-100"></div>

            {/* Border putih tipis */}
            <div className="absolute inset-4 border border-white pointer-events-none"></div>

            {/* Icon + Judul selalu statis di atas */}
            <div className="absolute top-8 left-8 z-20 flex items-center gap-4 text-white drop-shadow-md pointer-events-none">
              <span className="text-4xl">{cat.icon}</span>
              <h3 className="text-xl font-bold uppercase">{cat.title}</h3>
            </div>

            {/* Deskripsi muncul dari bawah dengan animasi naik */}
            <div
              className="absolute bottom-8 left-8 right-8 text-white opacity-0 translate-y-6
      group-hover:opacity-100 group-hover:translate-y-0
      transition-all duration-500"
            >
              <p className="text-sm leading-relaxed">{cat.description}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default MenuCategories;

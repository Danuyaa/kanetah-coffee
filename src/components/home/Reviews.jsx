import React, { useState, useEffect } from 'react';

// Data ulasan (sudah ditambahkan)
const reviews = [
  {
    name: 'Vicky Primandani',
    avatar: 'https://placehold.co/100x100/E3DCCA/2C2A2A?text=VP',
    text: "Tried this coffee shop while waiting for my late night train. This coffee shop is cozy and suitable for working place. They provide lots of electric socket for your devices. They also open until 23:00 on weekday."
  },
  {
    name: 'Brigitta Raras',
    avatar: 'https://placehold.co/100x100/E3DCCA/2C2A2A?text=BR',
    text: "Suka banget sama tempatnya, super cozy, kopinyaa enak. Bisa milih robusta/arabica, gelatonya juga enak. Beneran gelato yg lengket gituu, suara musiknya juga ga terlalu kenceng."
  },
  {
    name: 'Tanda Rizky Gani',
    avatar: 'https://placehold.co/100x100/E3DCCA/2C2A2A?text=TRG',
    text: "Coffee roastery dan cafe cukup ternama di Purwokerto. Rasa kopi lumayan enak dan tempat juga luas ada indoor dan outdoor. Jual gelato juga, tempat estetik, dan sejuk. Staf juga ramah."
  },
  {
    name: 'Rocky Saputra',
    avatar: 'https://placehold.co/100x100/E3DCCA/2C2A2A?text=RS',
    text: "Kedai Lokal yang sudah cukup lama berdiri. Suasananya sejuk walaupun cuaca diluar cukup panas. Ada ruangan untuk perokok dan ruangan yang bebas rokok. Harga coffee cukup reasonable."
  },
  {
    name: 'Andi Setiawan',
    avatar: 'https://placehold.co/100x100/E3DCCA/2C2A2A?text=AS',
    text: "A great place to hang out with friends. The ambiance is just perfect for long conversations. Their manual brew selection is top-notch. Highly recommended for coffee lovers in Purwokerto."
  }
];

const Reviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Efek untuk slider otomatis
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prevIndex => (prevIndex + 1) % reviews.length);
    }, 5000); // Ganti slide setiap 5 detik

    return () => clearInterval(interval);
  }, []);

  return (
    // KEMBALI KE TEMA PUTIH
    <section id="reviews" className="bg-white py-24 px-4">
      <div className="container mx-auto text-center">
        {/* Warna teks judul kembali ke gelap */}
        <h2 className="text-4xl font-bold text-brand-dark mb-12 uppercase tracking-wider">
          What Our Customers Say
        </h2>
        
        <div className="relative max-w-2xl mx-auto overflow-hidden">
          {/* Kontainer Slider */}
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {reviews.map((review, index) => (
              <div key={index} className="w-full flex-shrink-0 px-4">
                {/* Kartu review kembali ke terang */}
                <div className="bg-gray-50 p-8 rounded-lg min-h-[300px] flex flex-col justify-center">
                  <p className="text-gray-600 italic mb-6">"{review.text}"</p>
                  <div className="flex items-center justify-center">
                    <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full mr-4" />
                    {/* Warna nama kembali ke gelap */}
                    <span className="font-bold text-brand-dark uppercase">{review.name}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigasi Titik (Dots) */}
        <div className="flex justify-center mt-8 space-x-3">
          {reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              // Warna titik disesuaikan untuk tema terang
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentIndex === index ? 'bg-brand-dark scale-125' : 'bg-gray-300 hover:bg-gray-400'
              }`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;

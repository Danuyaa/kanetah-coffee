import React from 'react';

const VisitUs = () => {
  return (
    <section id="visit" className="py-24 bg-white">
      <div className="container mx-auto grid md:grid-cols-2 gap-16 items-center px-4">
        {/* Kolom Teks */}
        <div className="text-left">
          <h2 className="text-4xl font-bold text-brand-dark mb-6">Visit Us</h2>
          <div className="space-y-4 text-gray-700">
            <p>
              <strong>Society Coffee House Purwokerto</strong><br/>
              Jl. Prof. Dr. Suharso No.9B, Arcawinangun<br/>
              Purwokerto, Jawa Tengah 53113
            </p>
            <div>
              <h3 className="font-semibold text-brand-dark mb-1">Opening Hours</h3>
              <p>Monday - Sunday</p>
              <p>08:00 AM - 10:00 PM</p>
            </div>
            <a href="#" className="inline-block bg-brand-dark text-white font-bold py-3 px-8 rounded-full hover:bg-gray-700 transition-colors mt-4">
              Get Directions
            </a>
          </div>
        </div>
        
        {/* Kolom Peta */}
        <div>
          <div className="w-full h-96 rounded-lg overflow-hidden shadow-xl">
            {/* Ganti src dengan embed code Google Maps Anda */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.398327341851!2d109.2483393153669!3d-7.420844994645258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e655e8887555555%3A0x95e3532f74a159f8!2sSociety%20Coffee%20House!5e0!3m2!1sen!2sid!4v1662626888888!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisitUs;
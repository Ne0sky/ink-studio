import React from 'react';

const tattoos = [
  "https://images.unsplash.com/photo-1590246294702-036f88f01756",
  "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d",
  "https://images.unsplash.com/photo-1562962230-16bc46364924",
  "https://images.unsplash.com/photo-1598371838848-d31c337424cc",
  "https://images.unsplash.com/photo-1568515045052-f9a854d70bfd",
  "https://images.unsplash.com/photo-1603570388466-eb4281737bb9"
];

const Gallery = () => {
  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-12 text-ink-gold uppercase">Recent Works</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tattoos.map((src, index) => (
          <div key={index} className="group relative overflow-hidden rounded-lg cursor-pointer">
            <img 
              src={`${src}?w=500&h=500&fit=crop`} 
              alt={`Tattoo ${index}`} 
              className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-white border border-white px-4 py-2 uppercase tracking-widest">View Detail</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
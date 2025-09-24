import React from 'react';

const PlumpingKits = () => {
  const kits = [
    {
      image: './assets/images/kit-1.png',
      discount: '22% OFF',
      title: 'THE FULL WORKS',
      description: 'Buff, prep & plump kit',
      price: '£42.00',
      originalPrice: '£54.00'
    },
    {
      image: './assets/images/kit-2.png',
      discount: '16% OFF',
      title: 'FILTER FREE',
      description: 'Smooth, plump & prep kit',
      price: '£35.00',
      originalPrice: '£42.00'
    },
    {
      image: './assets/images/kit-3.png',
      discount: '27% OFF',
      title: 'PLUMP & FILL LINER BUNDLES',
      description: 'Plumping lip liner kit',
      price: '£35.00',
      originalPrice: '£48.00',
      colors: ['bg-pink-300', 'bg-rose-400', 'bg-red-600']
    },
    {
      image: './assets/images/kit-2.png',
      discount: '20% OFF',
      title: 'PREP & PLUMP',
      description: 'Prime, hydrate & plump kit',
      price: '£24.00',
      originalPrice: '£30.00'
    }
  ];

  return (
    <section className="mx-auto px-4 sm:px-6 lg:px-10 my-12">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <h2 className="trending text-orange-600 text-2xl sm:text-3xl font-bold tracking-wide">
          PLUMPING KITS
        </h2>
        <button className="banner-btn bg-orange-600 text-white px-5 py-2 rounded-full hover:bg-orange-700 transition">
          SHOP ALL KITS
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 text-gray-900">
        {kits.map((kit, index) => (
          <div key={index} className="hover:shadow-lg transition-shadow p-2">
            <div className="border border-orange-600 rounded-2xl p-4 relative bg-white flex justify-center items-center mb-4">
              <span className="absolute top-3 left-3 bg-orange-600 text-white text-xs font-semibold uppercase px-2 py-1 rounded-full">
                {kit.discount}
              </span>
              <img src={kit.image} alt={kit.title} className="w-full max-h-48 object-contain rounded-lg" />
            </div>
            <h3 className="text-base font-bold mb-2">{kit.title}</h3>
            <p className="text-sm mb-2">{kit.description}</p>
            {kit.colors && (
              <div className="flex space-x-2 text-xs mb-1">
                {kit.colors.map((color, colorIndex) => (
                  <span key={colorIndex} className={`w-4 h-4 rounded-full ${color} border border-gray-300`}></span>
                ))}
              </div>
            )}
            <div>
              <span className="text-orange-600 font-semibold">{kit.price}</span>
              <span className="line-through text-gray-400 ml-2">{kit.originalPrice}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PlumpingKits;
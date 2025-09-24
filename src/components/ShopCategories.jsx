import React from 'react';

const ShopCategories = () => {
  const categories = [
    { image: '/assets/images/shop-1.webp', title: 'LIP' },
    { image: './assets/images/shop-2.webp', title: 'FACE' },
    { image: './assets/images/shop-3.webp', title: 'KITS' }
  ];

  return (
    <section className="bg-[#fff7f2] py-10 px-4 sm:px-6 md:px-16">
      <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((category, index) => (
          <div key={index} className="relative rounded-2xl overflow-hidden">
            <img src={category.image} alt={`Shop ${category.title}`} className="w-full h-full object-cover rounded-2xl" />
            <div className="absolute top-4 left-4 text-white font-bold text-xl md:text-3xl leading-tight">
              <p className="text-sm font-normal uppercase">Shop</p>
              {category.title}
            </div>
          </div>
        ))}
      </div>

      <div className="points bg-white pt-5 pb-5 text-center mt-8 mb-12 px-2 text-xs md:text-sm font-bold 
            text-orange-600 tracking-wide flex flex-wrap justify-center gap-x-6 gap-y-2 select-none">
        <span>. CLINICALLY PROVEN TO PLUMP</span>
        <span>.100% NATURAL</span>
        <span>.VEGAN</span>
        <span>.CRUELTY-FREE</span>
        <span>. CERTIFIED ECO-CERT</span>
      </div>
    </section>
  );
};

export default ShopCategories;
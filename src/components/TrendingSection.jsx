import React from 'react';

const TrendingSection = () => {
  return (
    <section className="px-4 sm:px-6 md:px-16 py-10 rounded-2xl flex flex-col md:flex-row gap-6">
      <div className="md:w-1/2 relative rounded-2xl overflow-hidden">
        <span className="absolute top-4 left-4 bg-orange-500 px-6 py-1 rounded-full text-white text-xs font-semibold select-none uppercase z-10">
          <b>TRENDING ON TIKTOK</b>
        </span>
        <img src="./assets/images/trending.png" alt="Your Lips But Juicier" className="w-full rounded-2xl object-cover" />
        <h3 className="trending absolute top-12 left-6 text-white font-extrabold text-3xl md:text-4xl leading-tight z-10 select-none">
          YOUR LIPS<br />BUT JUICIER
        </h3>
      </div>

      <div className="md:w-1/2 rounded-2xl bg-white flex flex-col justify-center px-8 py-6 relative text-black text-left drop-shadow-md select-none">
        <div className="items-center justify-center flex">
          <img src="./assets/images/plump-juice.png" alt="Plump Juice clear" className="w-90 mb-4 object-contain" />
        </div>
        <h3 className="font-bold text-xl mb-1 uppercase ">PLUMP JUICE</h3>
        <p className="text-sm mb-2 text-gray-700">Coconut &bull; Clear</p>
        <p className="font-semibold mb-4">£18.00</p>
        <button className="banner-btn w-max border border-orange-500 text-orange-500 font-bold px-4 py-1 rounded-full text-sm hover:bg-orange-500 hover:text-white transition">
          ADD TO CART
        </button>
        <button aria-label="Next"
          className="absolute top-1/2 right-4 transform -translate-y-1/2 text-orange-500 p-1 border border-orange-500 rounded-full hover:bg-orange-500 hover:text-white transition h-10 w-10">
          &rarr;
        </button>
      </div>
      
    </section>
  );
};

export default TrendingSection;
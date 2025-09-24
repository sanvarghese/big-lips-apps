import React from 'react';

const FeaturedProducts = () => {
  return (
    <section className="mx-auto py-10 px-4 sm:px-6 md:px-16 text-center">
      <div className="flex justify-center space-x-8 mb-10 flex-wrap">
        <img src="./assets/images/products-proven.png" alt="Orange smear" className="" />
      </div>
      
      <h2 className="text-[#F15A24] font-extrabold text-3xl sm:text-4xl md:text-5xl leading-tight mb-4">
        PRODUCTS PROVEN <br /> TO PLUMP
      </h2>
      
      <p className="max-w-xl mx-auto text-gray-700 text-sm sm:text-base md:text-lg mb-8">
        Clean, conscious and clinically proven, our plumpers deliver real results so you can plump up your
        beauty, naturally.
      </p>
      
      <button
        className="text-[#F15A24] font-semibold border border-[#F15A24] rounded-full px-8 py-2 text-sm sm:text-base hover:bg-[#F15A24] hover:text-white transition-colors duration-300">
        SEE THE RESULTS
      </button>
    </section>
  );
};

export default FeaturedProducts;
import React from 'react';

const SocialFeed = () => {
  const socialImages = [
    '../../../../../assets/images/project-1.png',
    // './assets/images/project-1.png',
    './assets/images/project-2.png',
    './assets/images/project-3.png',
    './assets/images/project-4.png',
    './assets/images/project-5.png',
    './assets/images/project-6.png'
  ];

  return (
    <section className="mx-auto px-4 sm:px-6 py-12">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <h2 className="text-orange-600 text-2xl sm:text-3xl lg:text-[50px] font-bold">
          @PROJECT_COSMETICS
        </h2>
        <button className="border border-orange-500 rounded-full text-orange-500 text-sm md:text-base font-semibold px-5 py-2 hover:bg-orange-500 hover:text-white transition">
          Follow Us
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
        {socialImages.map((image, index) => (
          <img key={index} className="w-full rounded-2xl object-cover aspect-[3/5]" src={image} alt={`User ${index + 1}`} />
        ))}
      </div>
    </section>
  );
};

export default SocialFeed;
import React from 'react';

const MadeToPlump = () => {
  return (
    <section className="mx-auto my-14 bg-white rounded-3xl flex flex-col md:flex-row gap-6 shadow-lg relative overflow-hidden items-end">
      <div className="w-full md:w-1/2 rounded-3xl overflow-hidden relative">
        <img src="./assets/images/made-to-plump.png" alt="Plump Lips" className="object-cover w-full h-full" />
      </div>
      
      <div className="w-full md:w-1/2 py-14 pl-6">
        <h1 className="text-orange-600 text-3xl font-bold tracking-wide trending">
          MADE TO PLUMP, <br />MADE FOR EVERYONE
        </h1>
        <p className="text-gray-700 mb-6 max-w-lg">
          We're here to empower you to celebrate your natural beauty and have fun while doing it. That's why we've
          created derm-approved, clean and conscious plumpers that you can actually feel good about obsessing over.
        </p>
        <button className="banner-btn">
          DISCOVER MORE
        </button>
      </div>
    </section>
  );
};

export default MadeToPlump;
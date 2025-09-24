import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-orange-500 text-white px-4 sm:px-6 md:px-16 py-14 footer-bottom-wrapper">
      <div className="mx-auto grid grid-cols-1 md:grid-cols-4 gap-2">
        <div>
          <h4 className="font-bold uppercase mb-4 pt-5">SHOP</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Lip</a></li>
            <li><a href="#" className="hover:underline">Face</a></li>
            <li><a href="#" className="hover:underline">Kits</a></li>
            <li><a href="#" className="hover:underline">Shop All</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase mb-4 pt-5">ABOUT</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Our Story</a></li>
            <li><a href="#" className="hover:underline">Clinically Proven</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase mb-4 pt-5">HELP</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Contact Us</a></li>
            <li><a href="#" className="hover:underline">FAQs</a></li>
          </ul>
        </div>

        <div className="max-w-7xl mx-auto mt-8 flex justify-center gap-8 text-white pt-5">
          <a href="#" aria-label="Meta" className="hover:text-gray-200">
            <svg fill="currentColor" height="24" width="24" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2C6.48 2 2 6.48 2 12c0 4.93 3.66 9.02 8.44 9.88v-6.99H8.9v-2.89h1.54V9.62c0-1.52.9-2.36 2.28-2.36.66 0 1.35.12 1.35.12v1.48H13.7c-1.24 0-1.62.77-1.62 1.56v1.87h2.76l-.44 2.89h-2.32v6.99C18.34 21.02 22 16.93 22 12c0-5.52-4.48-10-10-10z" />
            </svg>
          </a>
          <a href="#" aria-label="Instagram" className="hover:text-gray-200">
            <svg fill="currentColor" height="24" width="24" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 2A3.75 3.75 0 004 7.75v8.5A3.75 3.75 0 007.75 20h8.5a3.75 3.75 0 003.75-3.75v-8.5A3.75 3.75 0 0016.25 4h-8.5zm8.5 1.5a1 1 0 110 2 1 1 0 010-2zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z" />
            </svg>
          </a>
          <a href="#" aria-label="TikTok" className="hover:text-gray-200">
            <svg fill="currentColor" height="24" width="24" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 2h3.2a4 4 0 004 4v7.75a5.5 5.5 0 11-6-5.23V2z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
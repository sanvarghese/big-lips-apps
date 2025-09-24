import React, { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header>
      <div className="top-div">
        <p className="top-text text-white text-center">
          FREE UK SHIPPING ON ORDERS OVER £40
        </p>
      </div>

      <div className="main-nav">
        <button 
          id="navToggle" 
          className="lg:hidden text-orange-600 text-3xl focus:outline-none" 
          aria-label="Toggle Menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>

        <div 
          id="navMenu" 
          className={`${isMenuOpen ? 'flex' : 'hidden'} lg:flex flex-col lg:flex-row items-center gap-6 mt-4 lg:mt-0`}
        >
          <div className="nav-first-list">
            <ul className="flex flex-col lg:flex-row gap-6">
              <li>SHOP</li>
              <li>ABOUT</li>
              <li>LEARN</li>
            </ul>
          </div>

          <div className="nav-head">
            <p>PROJECT</p>
          </div>

          <div className="nav-second-list mt-4 lg:mt-0">
            <ul className="flex flex-col lg:flex-row gap-6">
              <li>SEARCH</li>
              <li className="cart-name">
                CART <span className="cart-span">0</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
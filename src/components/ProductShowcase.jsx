import React from 'react';

const ProductShowcase = () => {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [swiper, setSwiper] = React.useState(null);

  React.useEffect(() => {
    // Load Swiper CSS
    const swiperCSS = document.createElement('link');
    swiperCSS.rel = 'stylesheet';
    swiperCSS.href = 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css';
    document.head.appendChild(swiperCSS);

    // Load Swiper JS
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js';
    script.onload = () => {
      // Initialize Swiper after script loads
      const swiperInstance = new window.Swiper('.product-swiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
          enabled: false, // Hide pagination dots
        },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
        breakpoints: {
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
          1024: {
            slidesPerView: 4,
            spaceBetween: 30,
          },
        },
        on: {
          slideChange: function () {
            setCurrentSlide(this.activeIndex);
          }
        }
      });
      setSwiper(swiperInstance);
    };
    document.head.appendChild(script);

    return () => {
      // Cleanup
      if (swiperCSS.parentNode) swiperCSS.parentNode.removeChild(swiperCSS);
      if (script.parentNode) script.parentNode.removeChild(script);
    };
  }, []);

  const products = [
    {
      image: './assets/images/plump-3.png',
      title: 'PLUMP Fill',
      description: 'Plumping & hydrating lip oil',
      price: '£18.00',
      colors: ['#d1d5db', '#fbb6ce']
    },
    {
      image: './assets/images/plump-1.png',
      title: 'PLUMP JUICE',
      description: 'Plumping & hydrating lip oil',
      price: '£18.00',
      colors: ['#d1d5db', '#fbb6ce', '#dc2626']
    },
    {
      image: './assets/images/plump-2.png',
      title: 'EXTREME MATTE PLUMPING PRIMER',
      description: 'Extreme plumping lip primer',
      price: '£16.00'
    },
    {
      image: './assets/images/plump-3.png',
      title: 'PLUMP & FILL',
      description: 'Plumping lip liner',
      price: '£16.00',
      colors: ['#fbb6ce', '#fde047', '#fecaca', '#fed7aa', '#be185d', '#dc2626']
    },
    {
      image: './assets/images/plump-3.png',
      title: 'GLOSSY PLUMP',
      description: 'High-shine plumping gloss',
      price: '£20.00',
      colors: ['#ec4899', '#f97316']
    },
    {
      image: './assets/images/plump-1.png',
      title: 'MATTE PLUMP',
      description: 'Matte finish plumping lipstick',
      price: '£22.00',
      colors: ['#7c2d12', '#991b1b', '#be123c']
    }
  ];

  return (
    <section className="py-10 px-4 sm:px-6 md:px-16 bg-gray-50">
      <div className="mx-auto max-w-7xl">
        <div className="flex justify-between items-center mb-8">
          <h2 className="font-extrabold text-orange-600 text-xl sm:text-2xl trending-2 ">
            BEST IN PLUMP
          </h2>
          <div className="swiper-button-next modern-arrow modern-arrow-next"></div>
        </div>

        {/* Swiper Container */}
        <div className="relative">

          <div className="swiper product-swiper">
            <div className="swiper-wrapper">
              {products.map((product, index) => (
                <div key={index} className="swiper-slide">
                  <div className="rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full">
                    <div className="border border-orange-300 rounded flex justify-center items-center bg-gradient-to-br from-orange-50 to-pink-50">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="object-cover rounded-lg h-90 w-full"
                        onError={(e) => {
                          e.target.src = '';
                        }}
                      />
                    </div>
                    <div className="p-4 flex flex-col flex-grow">
                      <h3 className="font-bold text-sm mb-2 text-gray-900">{product.title}</h3>
                      <p className="text-xs text-gray-700 mb-2 flex-grow">{product.description}</p>
                      <p className="text-sm font-semibold text-orange-600 mb-3">{product.price}</p>
                      {product.colors && (
                        <div className="flex space-x-2">
                          {product.colors.map((color, colorIndex) => (
                            <span
                              key={colorIndex}
                              className="w-5 h-5 rounded-full border-2 border-gray-300 shadow-sm hover:scale-110 transition-transform cursor-pointer"
                              style={{ backgroundColor: color }}
                              title={`Color option ${colorIndex + 1}`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Modern Navigation arrows */}
            {/* <div className="swiper-button-prev modern-arrow modern-arrow-prev"></div> */}
          </div>
        </div>

        {/* Custom Modern Styles for Swiper */}
        <style jsx>{`
          .modern-arrow {
            // background: linear-gradient(135deg, #e00000ff 0%, #0073e7ff 100%);
            background:none;
            border: 1px solid #e00000a5;
            border-radius: 50px;
            width: 48px !important;
            height: 48px !important;
            // box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08), 0 2px 4px rgba(0, 0, 0, 0.04);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            backdrop-filter: blur(8px);
            color: #e00000ff !important;
          }
          
          .modern-arrow::after {
            font-size: 16px !important;
            font-weight: 700;
          }
          
          .modern-arrow:hover {
            background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
            border-color: #ea580c;
            color: white !important;
            box-shadow: 0 8px 24px rgba(249, 115, 22, 0.25), 0 4px 8px rgba(249, 115, 22, 0.15);
            transform: translateY(-2px) scale(1.05);
          }
          
          .modern-arrow:active {
            transform: translateY(0) scale(1.02);
            box-shadow: 0 4px 12px rgba(249, 115, 22, 0.2), 0 2px 4px rgba(249, 115, 22, 0.1);
          }
          
          .modern-arrow.swiper-button-disabled {
            opacity: 0.3;
            background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
            border-color: #e2e8f0;
            color: #9ca3af !important;
            transform: none;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.04);
            cursor: not-allowed;
          }
          
          .modern-arrow-next {
            right: -24px;
          }
          
          .modern-arrow-prev {
            left: -24px;
          }
          
          @media (max-width: 768px) {
            .modern-arrow-next {
              right: 10px;
            }
            
            .modern-arrow-prev {
              left: 10px;
            }
            
            .modern-arrow {
              width: 40px !important;
              height: 40px !important;
              border-radius: 10px;
            }
            
            .modern-arrow::after {
              font-size: 14px !important;
            }
          }
          
          .swiper-slide {
            height: auto;
            display: flex;
          }
          
          .swiper-slide > div {
            width: 100%;
            display: flex;
            flex-direction: column;
          }
          
          /* Hide default pagination */
          .swiper-pagination {
            display: none !important;
          }
        `}</style>
      </div>
    </section>
  );
};

export default ProductShowcase;
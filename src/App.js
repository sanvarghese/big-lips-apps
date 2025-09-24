import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import Banner from './components/Banner';
import ShopCategories from './components/ShopCategories';
import ProductShowcase from './components/ProductShowcase';
import FeaturedProducts from './components/FeaturedProducts';
import TrendingSection from './components/TrendingSection';
import PlumpingKits from './components/PlumpingKits';
import MadeToPlump from './components/MadeToPlump';
import SocialFeed from './components/SocialFeed';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-[#fff7f2]">
      <Header />
      <Banner />
      <ShopCategories />
      <ProductShowcase />
      <FeaturedProducts />
      
      
      <TrendingSection />
      {/* Featured Logos Section */}
      <section className="bg-white  mx-auto px-4 sm:px-6 md:px-16 py-10">
        <p className="text-center text-gray-600 mb-8 font-semibold tracking-wide select-none">FEATURED IN</p>
        <div className="flex justify-center items-center gap-8 flex-wrap">
          <img src="./assets/images/logo-1.png" alt="Fabulous" className="object-contain" />
          <img src="./assets/images/logo-2.png" alt="Closer" className="object-contain" />
          <img src="./assets/images/logo-4.png" alt="Refinery29" className="object-contain" />
          <img src="./assets/images/logo-5.png" alt="Mail Online" className="object-contain" />
          <img src="./assets/images/logo-6.png" alt="This Morning" className="object-contain" />
          <img src="./assets/images/logo-7.png" alt="Cosmopolitan" className="object-contain" />
        </div>
      </section>
      
      <PlumpingKits />
      <MadeToPlump />
      <SocialFeed />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;

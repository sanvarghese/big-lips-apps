import React from 'react';

const Newsletter = () => {
  return (
    <section className="footer-top mx-auto px-4 sm:px-6 md:px-16 bg-white py-12 mr-15 ml-15 rounded-t-3xl rounded-b-3xl border border-orange-500 footer-top-wrapper">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex-1 text-center md:text-left">
          <h2 className="footer-toptext text-orange-600 text-3xl md:text-4xl font-extrabold tracking-tight mb-3">
            GET ON THE VIP LIST
          </h2>
          <p className="text-orange-600 text-sm md:text-base max-w-md mx-auto md:mx-0 text-start">
            Sign up for 15% off and be the first to know about our latest offers &amp; news
          </p>
        </div>

        <form className="flex-1 w-full max-w-xl mx-auto md:mx-0" action="#" method="POST">
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <input type="text" name="name" placeholder="Your Name" required
              className="flex-1 border border-orange-500 rounded-full py-3 px-5 text-orange-600 placeholder-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition" />
            <input type="email" name="email" placeholder="Your email" required
              className="flex-1 border border-orange-500 rounded-full py-3 px-5 text-orange-600 placeholder-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition" />
          </div>
          <button type="submit" className="sign-btn sm:w-auto bg-orange-600 hover:bg-orange-700
                         text-white font-bold rounded-full py-3 px-10 transition">
            SIGN UP
          </button>
          <p className="text-orange-600 mt-3 text-center sm:text-right max-w-md mx-auto sm:mx-0">
            *By signing up, you agree to our <a href="#" className="underline hover:text-orange-700">Privacy Policy</a>.
          </p>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
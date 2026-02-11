import React from "react";

const Hero = () => {
  return (
    <section className="bg-gray-800 text-white h-screen flex flex-col justify-center items-center text-center px-4">
      <h1 className="text-5xl md:text-6xl font-bold mb-4">
        Get Fit, Stay Strong
      </h1>
      <p className="text-xl md:text-2xl mb-6">
        Join our gym and transform your life today.
      </p>
      <button className="bg-red-500 px-6 py-3 rounded-lg text-lg font-semibold hover:bg-red-600">
        Join Now
      </button>
    </section>
  );
};

export default Hero;

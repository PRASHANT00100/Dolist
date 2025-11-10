import React from "react";

const Home = ({ onStart }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 text-center">
      <h1 className="text-4xl font-bold mt-10">
        Simplify Your Life with Our <br /> Todo App
      </h1>
      <p className="mt-4">
        Stay organized and boost your productivity with our intuitive todo
        website. <br /> Experience a modern approach to task management that
        fits your lifestyle.
      </p>

      <div className="flex items-center justify-center gap-4 mt-6">
        <button
          className="px-4 py-2 border-2 border-red-500 text-red-500 rounded hover:bg-red-50 transition-all"
          onClick={onStart}
        >
          Get started
        </button>
        <button className="px-4 py-2 border-2 border-red-500 bg-red-500 text-white rounded hover:bg-red-600 transition-all">
          Learn more
        </button>
      </div>
    </div>
  );
};

export default Home;

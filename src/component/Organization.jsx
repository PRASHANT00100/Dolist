import React, { useEffect, useState } from "react";
import logo from "../assets/image.png";

const slides = [
  {
    id: 1,
    title: "Welcome to Osumare",
    subtitle: "Discover features",
    img: "https://plus.unsplash.com/premium_photo-1661375231169-d18706be6780?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070",
  },
  {
    id: 2,
    title: "Grow Together",
    subtitle: "Collaborate with teams",
    img: "https://plus.unsplash.com/premium_photo-1661544812303-24f6d502578a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070",
  },
  {
    id: 3,
    title: "Stay Updated",
    subtitle: "Get the latest",
    img: "https://plus.unsplash.com/premium_photo-1661375231169-d18706be6780?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070",
  },
];

const Organization = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      4000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section className="w-full px-4 py-8 mt-5">
      <div className="flex flex-col md:flex-row items-stretch gap-6 mb-8 md:h-96 md:ml-10 w-full">
        <div className="w-full md:w-[60%] bg-red-500 text-white p-6 rounded-lg h-full">
          <h1 className="font-light text-3xl">Organize.</h1>
          <h1 className="font-bold text-3xl">Achieve.</h1>
          <h1 className="font-bold text-3xl">Relax.</h1>
          <p className="mt-4">
            Turn clutter into clarity, chaos into control, and dreams into done.
            Bold visions into market success
          </p>

          <div className="flex items-center justify-center gap-4 mt-8 mb-5">
            <button className=" md:px-4 py-2 border-2 border-white bg-white text-black rounded transition-all">
              Get Started Today
            </button>
            <button className=" md:px-4 py-2 border-2  border-white/10 bg-white/10 text-white rounded hover:bg-red-600 transition-all">
              Discover Features
            </button>
          </div>
        </div>

        <div className="w-full md:w-[30%] h-full">
          <div className="relative overflow-hidden rounded-lg h-full">
            <div
              className="flex transition-transform duration-700  h-full"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {slides.map((s) => (
                <div
                  key={s.id}
                  className="w-full flex-none h-full flex items-center justify-center text-white"
                >
                  <img
                    src={s.img}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              ))}
            </div>

            <button
              aria-label="Previous slide"
              onClick={() =>
                setIndex((i) => (i - 1 + slides.length) % slides.length)
              }
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/50 rounded-full p-2"
            >
              ‹
            </button>
            <button
              aria-label="Next slide"
              onClick={() => setIndex((i) => (i + 1) % slides.length)}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/50 rounded-full p-2"
            >
              ›
            </button>
          </div>
        </div>
      </div>

      <img
        src={logo}
        alt="image"
        className="mt-8 w-full md:w-[85%] md:ml-16 mx-auto"
      />
    </section>
  );
};

export default Organization;

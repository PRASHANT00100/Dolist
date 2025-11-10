import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";

const testimonials = [
  {
    id: 2,
    name: "Aman Sharma",
    role: "Marketing Lead, BrightSoft",
    text: `An absolutely amazing experience. The team collaboration tools are game-changing.`,
    img: img2,
  },
];

const Testimonial = () => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const t = testimonials[index];

  return (
    <section className="px-6 py-12 md:px-16 mt-5">
      <div className="md:ml-6 text-left mb-10">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
          Customer Testimonials
        </h2>
        <p className="mt-2 text-gray-600">
          This tool has transformed my productivity and organization!
        </p>
      </div>

      <div className="relative bg-white shadow-md rounded-md flex flex-col md:flex-row items-center justify-between p-8 md:p-12 max-w-5xl mx-auto border-l-8 border-t-8 border-b-8 border-red-500 transition-transform hover:-translate-y-1 hover:shadow-xl">
        <div className="md:w-2/3 pr-6  transition-all duration-500 ease-in-out">
          <p
            key={t.id}
            className="text-2xl font-semibold text-gray-800 leading-snug mb-6"
          >
            {t.text}
          </p>

          <div className="flex items-center gap-3 mb-8">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div>
              <h3 className="font-bold text-black">{t.name}</h3>
              <p className="text-gray-600 text-sm">{t.role}</p>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={prev}
              className="w-10 h-10 flex items-center justify-center border-2 border-red-500 rounded-full text-red-500 hover:bg-red-500 hover:text-white transition"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 flex items-center justify-center bg-red-500 rounded-full text-white hover:bg-red-600 transition"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="md:w-1/3 mt-8 md:mt-0">
          <div className="relative">
            <div className="absolute top-3 left-3 w-full h-full border-4 border-red-500 rounded-md -z-10"></div>
            <img
              src={t.img}
              alt={t.name}
              className="rounded-md object-cover w-full h-[250px] md:h-[300px] shadow-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;

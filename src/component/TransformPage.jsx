import React from "react";

const Card = ({ number, title, children }) => (
  <div className="bg-[#f7f7f7] rounded-2xl shadow-md w-64 h-80 p-4 flex flex-col">
    <div className="flex items-start justify-between">
      <i className="fa-brands fa-telegram fa-2xl mt-10 text-red-500"></i>
      <h1 className="text-muted  ">{number}</h1>
    </div>
    <h5 className="mt-4 text-lg font-semibold">{title}</h5>
    <div className="flex  gap-2 my-4">
      <div className="w-10 h-2 bg-red-500 rounded-full"></div>
      <div className="w-3 h-2 bg-red-500 rounded-full"></div>
    </div>
    <p className="text-sm mt-2 flex-1">{children}</p>
  </div>
);

const TransformPage = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 text-center my-16">
      <div className="max-w-3xl mx-auto px-4 text-center my-8">
        <h1 className="text-3xl font-extrabold mb-4">
          Transform Your Productivity with Our Innovative To-Do List Features
        </h1>
      </div>

      <div className="flex flex-wrap justify-center gap-6">
        <Card number="01" title="User-Friendly  Interface">
          Our platform offers seamless task management to boost your efficiency.
        </Card>

        <Card number="02" title="Collaborate & Share Effortlessly">
          Invite team members to work together and achieve your goals faster.
        </Card>

        <Card number="03" title="Effortless Collaboration">
          Invite team members to work together and achieve your goals faster.
        </Card>

        <Card number="04" title=" Seamless Access">
          Stay connected and manage your tasks on the go with ease.
        </Card>
      </div>
    </div>
  );
};

export default TransformPage;

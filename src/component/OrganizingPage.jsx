import React from "react";
import logo from '../assets/Organization.png'
const OrganizationPage = () => {
    return (
       <div className="w-full mx-auto p-5 mt-5">
        <div className="flex flex-col md:flex-row gap-6 text-left">
            <div className="w-full md:w-3/5 ">
                <img src={logo} alt="organization.png" className="w-[90%] h-auto object-contain rounded-lg" />
            </div>
            <div className="w-full md:full lg:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
                <h1 className="font-extrabold  sm:text-3xl">Start Organizing Your Life Today</h1>
                <p className="mt-4">Join us now and transform your productivity with our intuitive to-do list platform!</p>
                <div className="flex gap-4 mt-8">
                    <button className="px-4 py-2 bg-red-500 text-white hover:bg-red-600 transition-all ">
                        Sign Up
                    </button>
                    <button className="px-4 py-2 border-2 border-red-500 text-black hover:bg-red-50 transition-all ">
                        Learn more
                    </button>
                </div>
            </div>

        </div>

        </div>
    )}

    export default OrganizationPage;
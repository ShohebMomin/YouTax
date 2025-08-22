import React, { useState, useEffect } from "react";

const Herosection = (props) => {
  return (
    <>
      <div className="md:w-full md:h-[65vh] overflow-hidden relative">
        <img
          className="w-full h-full object-stretch"
          src="/Images/herosection.jpg"
          alt="herosectionImage"
        />
        <div className="absolute  inset-0 flex flex-col md:space-y-2 text-center items-center justify-center md:w-screen md:h-[65vh]">
          <h1 className="text-amber-300 text-3xl font-semibold">
            {props.title}
          </h1>
          <hr className="bg-white text-amber-50 md:w-[10vw] w-30 h-0.5" />
          <p className="text-white">{props.subtitle}</p>
        </div>
      </div>
    </>
  );
};

export default Herosection;

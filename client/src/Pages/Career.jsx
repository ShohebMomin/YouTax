import React from "react";
import CareerHeroSection from "../Components/CareerHeroSection";
import OpenPositions from "../Components/OpenPositions";
import WhyJoinOurTeam from "../Components/WhyJoinOurTeam";

const Career = () => {
  return (
    <>
      <CareerHeroSection />
      <section className="w-full py-12 mt-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <WhyJoinOurTeam />
        </div>
      </section>
      <OpenPositions />
    </>
  );
};

export default Career;

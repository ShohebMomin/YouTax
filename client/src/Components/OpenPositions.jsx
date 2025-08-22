import React, { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import { ArrowRight } from "lucide-react";

const OpenPositions = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch("./open-position.json")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.log("Error fetching data from json file ", err));
  }, []);

  return (
    <>
      <section className="font-inter">
        <h4 className="text-center text-4xl font-semibold secondaryText leading-tight my-10 font-inter">
          Currently Open Positions
        </h4>
        <div className="md:grid md:grid-cols-2 space-y-4 px-10 place-items-center m-auto">
          {data.map((position) => (
            <div className="md:w-[45vw] md:h-[40vh] w-svw p-5 rounded-2xl md:px-10 md:py-5 relative space-y-4 border border-gray-300">
              <h1 className="text-2xl">{position.heading}</h1>
              <hr className="border-t border-gray-300" />
              <p>{position.salary}</p>
              <p>{position.experience}</p>
              <div className="flex flex-row space-x-2 absolute right-10 top-20 ">
                <MapPin />
                <p>{position.location}</p>
              </div>
              <p>{position.description}</p>
              <button className="bg-[#FFBF00] primary-btn px-3 py-1 rounded-lg transition-all flex items-center gap-2 group">
                Apply Now{" "}
                <ArrowRight className="w-5 h-5 transform transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default OpenPositions;

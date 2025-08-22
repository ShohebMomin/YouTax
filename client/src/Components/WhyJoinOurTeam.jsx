import React from "react";
import { motion } from "framer-motion";


const features = [
  {
    id: "01",
    title: "Automated Compliance Calendar",
    desc: "Work smarter with advanced tools like our compliance calendar that makes managing deadlines efficient and hassle-free.",
  },
  {
    id: "02",
    title: "Proactive Proactive Learning & Alerts",
    desc: "Stay ahead with real-time updates and guidance that keep you sharp and industry-ready.",
  },
  {
    id: "03",
    title: "Mentorship from Experts",
    desc: "Learn directly from senior professionals with years of hands-on experience in taxation, finance, and advisory.",
  },
  {
    id: "04",
    title: "Career Growth Opportunities",
    desc: "Grow with us through challenging assignments, client exposure, and continuous professional development.",
  },
];


const WhyJoinOurTeam = () => {
  return (
    <>
      {/* Left Column */}
      <div className="space-y-6">
        <p className="text-md text-[#FFBF00] text-2xl primaryText uppercase tracking-wider font-semibold">
          WHY JOIN OUR TEAM
        </p>
        <h2 className="text-4xl font-semibold secondaryText leading-tight">
          Shaping Financial Experts, <br className="hidden md:block" /> for a
          Stronger Tomorrow
        </h2>
        <div className="mt-6 ">
          <img
            src="/Images/why-join-our-team.png"
            alt="Who We Are"
            width={429}
            height={525}
            className="rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-[90px] bg w-[500px] h-[480px] shadow-md object-cover"
          />
        </div>
      </div>
      {/* Right Column */}
      <div className="space-y-6">
        <p className="text-gray-900 text-md leading-relaxed">
          At YOUTAX INDIA CONSULTING PRIVATE LIMITED, we believe that our people
          are our greatest strength.We’re more than just a tax consulting
          firm—we’re a collaborative space where professionals grow, learn, and
          create meaningful impact.
        </p>
        <p>
          When you join our team, you become part of a culture that values
          integrity, innovation, and continuous learning. With experienced
          Chartered Accountants, Company Secretaries, and Consultants by your
          side, you’ll gain exposure to diverse projects and unlock your full
          potential.
        </p>
        {/* Feature Points */}
        <div className="mt-8 space-y-8">
          {features.map((item, index) => (
            <motion.div
              key={item.id}
              className={`flex items-center gap-4 ${
                index !== features.length - 1
                  ? "border-b border-gray-300 pb-6"
                  : ""
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="text-3xl md:text-5xl mr-2 font-bold secondaryText min-w-[50px]">
                {item.id}
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900">
                  {item.title}
                </h4>
                <p className="text-md text-gray-800 mt-1">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
};

export default WhyJoinOurTeam;

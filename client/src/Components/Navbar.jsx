import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";

const servicesList = [
  {
    id: "s1",
    option: "Income Tax Audit",
    link: "/income-tax-audit",
  },
  {
    id: "s2",
    option: "Company Audit",
    link: "/company-audit",
  },
  {
    id: "s3",
    option: "Company Incorporation",
    link: "/company-incorporation",
  },
  {
    id: "s4",
    option: "GST E Filing",
    link: "/gst-e-filing",
  },
  {
    id: "s5",
    option: "LLP Incorporation",
    link: "/llp-incorporation",
  },
  {
    id: "s6",
    option: "PF And ESIC Registration",
    link: "/pf-and-esic-registration",
  },
  {
    id: "s7",
    option: "TDS Preparation And E Filing",
    link: "/tds-preparation-and-e-filing",
  },
  {
    id: "s8",
    option: "Accounting",
    link: "/accounting",
  },
  {
    id: "s9",
    option: "Digital Signature",
    link: "/digital-signature",
  },
  {
    id: "s10",
    option: "Food License",
    link: "/food-license",
  },
  {
    id: "s11",
    option: "PAN Application",
    link: "/pan-application",
  },
  {
    id: "s12",
    option: "GST Registration",
    link: "/gst-registration",
  },
  {
    id: "s13",
    option: "Income Tax E Filing",
    link: "/income-tax-e-filing",
  },
  {
    id: "s14",
    option: "Partnership Firm Registration",
    link: "/partnership-firm-registration",
  },
  {
    id: "s15",
    option: "Professional Tax",
    link: "/professional-tax",
  },
  {
    id: "s16",
    option: "Project Report",
    link: "/project-report",
  },
  {
    id: "s17",
    option: "ROC Compliances",
    link: "/roc-compliances",
  },
  {
    id: "s18",
    option: "Shop Act License",
    link: "/shop-act-license",
  },
  {
    id: "s19",
    option: "TAN Application",
    link: "/tan-application",
  },
  {
    id: "s20",
    option: "Udyam Registration",
    link: "/udyam-registration",
  },
  {
    id: "s21",
    option: "Hire An Accountant",
    link: "/hire-an-accountant",
  },
  {
    id: "s22",
    option: "Trademark Registration",
    link: "/trademark-registration",
  },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const listElement = [
    {
      id: "events",
      name: "Events",
      link: "",
    },
    {
      id: "about-us",
      name: "About-Us",
      link: "",
    },
    {
      id: "services",
      name: "Services",
      link: "services/income-tax-audit",
      dropdown: true,
      children: servicesList,
    },
    {
      id: "free-sign-up",
      name: "Free Sign Up",
      link: "",
    },
    {
      id: "login",
      name: "Login",
      link: "",
    },
    {
      id: "contact",
      name: "Contact",
      link: "",
    },
    {
      id: "career",
      name: "Career",
      link: "career",
    },
  ];

  const renderMenu = () => {
    return (
      <ul id="navbar-elments" className="md:flex gap-10 font-bold">
        {listElement.map((element, index) =>
          // rendering nav element if they have dropdown
          element.dropdown ? (
            <li className="relative group" id={element.id} key={element.id}>
              <button
                onClick={() => setIsActive(!isActive)}
                className="hover:text-blue-500 flex items-center"
              >
                <Link to="services/income-tax-audit">{element.name}</Link>
                <ChevronDown className="ml-1 w-4 h-4" />
              </button>
              {/* Dropdown Menu */}
              <ul
                className={`p-2 md:py-5 space-y-2 absolute z-50 left-0 mt-2 w-80 h-80 bg-white text-black overflow-y-auto shadow-md font-semibold  ${
                  isActive ? "visible" : "invisible"
                } group-hover:opacity-100 group-hover:visible transition duration-300 ease-in-out`}
              >
                {element.children.map((service, index) => (
                  <li
                    key={service.id}
                    className="hover:bg-gray-100 hover:text-blue-500 hover:translate-x-2 transform transition-transform duration-300 ease-in-out"
                  >
                    <Link to={`services${service.link}`}>{service.option}</Link>
                  </li>
                ))}
              </ul>
            </li>
          ) : (
            // rendering nav elements if they don't have dropdown
            <Link to={element.link}>
              <li key={element.id} id={element.id}>
                {element.name}
              </li>
            </Link>
          )
        )}
      </ul>
    );
  };

  return (
    <>
      <nav className=" md:flex justify-center items-center">
        <div className="hidden md:flex justify-between items-center md:w-full md:px-10 md:h-20">
          {/* Logo */}
          <div id="logo" className="md:h-20">
            <img
              className="md:w-full md:h-full object-contain"
              src="/Images/youtaxindialogo.png"
            />
          </div>
          {/* Menu items */}
          {renderMenu()}
          <button
            id="reserve-puja-btn"
            className="bg-amber-300 md:px-10 py-2 rounded-2xl"
          >
            Button
          </button>
        </div>
        {/* Mobile Hamburger */}
        <div className="md:hidden flex justify-between px-5 items-center h-[5vh] z-50">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={35} /> : <Menu size={35} />}
          </button>
          <div className="text-center w-1/4 h-[5vh]  text-2xl font-bold">
            <img
              className="w-full h-full"
              src="/Images/youtaxindialogo.png"
              alt="youtax logo"
            />
          </div>
        </div>
        {/* Mobile Menu */}
        <div
          className={`md:hidden bg-white shadow-md absolute top-8 z-50 w-full pb-4 px-8  transition-all duration-300 ease-in-out ${
            isOpen ? "opacity-100" : "opacity-0 py-0"
          }`}
        >
          {renderMenu()}
        </div>
      </nav>
    </>
  );
};

export default Navbar;

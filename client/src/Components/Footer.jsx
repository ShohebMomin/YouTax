import React from "react";

const Footer = () => {
  return (
    <>
      <footer className="bg-blue-900 flex-row md:flex justify-around mt-10 text-white">
        <div className=" md:h-full p-5  text-center space-y-4">
          <img
            className="w-60 m-auto"
            src="/Images/youtaxindialogo.png"
            alt="youtax logo"
          />
          <p className="mt-4">
            Founded in 2018 by Mr. Nandkishor And Mrs. Sonali Devadnye, YOUTAX
            INDIA CONSULTING PRIVATE LIMITED has come a long way from its
            beginnings in Hadapsar Pune.
          </p>
        </div>
        <div className="md:w-full md:h-full p-5  text-left space-y-4 ">
          <h1 className="font-bold text-2xl">Contact</h1>
          <p>
            <strong>Call :</strong> +(91) 9610456254
          </p>
          <p>
            <strong>Email :</strong> info@youtax.in
          </p>
          <p>
            <strong>Address :</strong> Office No 1, Savli Building, DP Rd,
            Hadapsar,Pune Maharashtra - 411028 India
          </p>
        </div>
        <div className="md:w-full md:h-full space-y-4 p-5">
          <h1 className="text-2xl font-bold">Help US</h1>
          <p>About Us</p>
          <p>Contact Us</p>
          <p>Privacy Policy</p>
          <p>Terms & Conditions</p>
          <p>Refund Policy</p>
          <p>Franchice Login</p>
        </div>
        <div className="md:w-full md:h-full space-y-4 p-5">
          <h1 className="text-2xl font-bold">Opening Hours</h1>
          <p>
            <strong>MON - SAT</strong> : 10AM to 6PM & Sunday Off
          </p>
        </div>
      </footer>
      <div className="w-full h-12 md:text-base text-xs bg-gray-800 text-white text-center items-center flex justify-center">
        <p>Copyright @2021 YOUTAX India Consulting Pvt. Ltd</p>
      </div>
    </>
  );
};

export default Footer;

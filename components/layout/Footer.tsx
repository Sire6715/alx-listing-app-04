import React from "react";
import { IMAGE_PATHS } from "@/constants";
import Image from "next/image";
import { Quicksand } from "next/font/google";

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
});

const Footer = () => {
  return (
    <div
      className={`${quicksand.className}  px-[2rem] lg:px-0 text-[9px] lg:text-[12px] h-fit bg-[#222222]  mt-[7rem] border-t-[30px] border-t-[#34967C]`}
    >
      <div className="flex flex-col  xl:flex-row md:flex-col ">
        <div className="flex flex-col gap-4 xl:m-[4rem] md:my-[4rem] md:px-[10rem] xl:px-[1rem] xl:w-[50%]">
          <div className="my-[0.5rem] lg:my-[2rem]">
            <Image
              src={IMAGE_PATHS.logo}
              alt={IMAGE_PATHS.logo}
              height={60}
              width={60}
            />
          </div>
          <p className="md:w-[85%] xl:w-full my-4 lg:leading-[1.5rem]">
            ALX is a platform where travelers can discover and book unique,
            comfortable, and affordable lodging options worldwide. From cozy
            city apartments and tranquil countryside retreats to exotic
            beachside villas, ALX connects you with the perfect place to stay
            for any trip.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 xl:items-start xl:m-[4rem] md:my-[4rem] md:px-[10rem] xl:px-[1rem] mb-[2rem] xl:w-[50%]">
          <ul className="leading-[1.5rem] lg:leading-[2rem] cursor-pointer [&>li:not(:first-child)]:hover:text-[#34967C]">
            <li className="text-[16px] lg:text-[20px] mb-4 font-semibold">Exlpore</li>
            <li>Apartments in Dubai</li>
            <li>Hotels in New York</li>
            <li>Villa in Spain</li>
            <li>Mansion in Indonesia</li>
          </ul>
          <ul className="leading-[1.5rem] lg:leading-[2rem] cursor-pointer [&>li:not(:first-child)]:hover:text-[#34967C]">
            <li className="text-[16px] lg:text-[20px] mb-4 font-semibold">Company</li>
            <li>About us</li>
            <li>Blog</li>
            <li>Career</li>
            <li>Customer</li>
            <li>Brand</li>
          </ul>
          <ul className="leading-[1.5rem] lg:leading-[2rem] cursor-pointer [&>li:not(:first-child)]:hover:text-[#34967C]">
            <li className="text-[16px] lg:text-[20px] mb-4 font-semibold">Help</li>
            <li>Support</li>
            <li>Cancel Booking</li>
            <li>Refunds Process</li>
          </ul>
        </div>
        <div className="md:my-[5rem] xl:my-[15rem] my-[2rem] flex items-center justify-center">
          <hr className="w-[90%] border-t-2 lg:border-t-4  border-[#FFFFFF17]" />
        </div>
      </div>

      <div className="flex flex-col xl:flex-row md:flex-col md:px-[10rem] md:items-center xl:justify-between gap-[2rem]">
        <p>
          Some hotel requires you to cancel more than 24 hours before check-in.
          Details <span className="text-[#34967C] cursor-pointer">here</span>
        </p>
        <div>
          <ul className="flex cursor-pointer align-middle justify-around lg:gap-[4rem]">
            <li>Terms of Service</li>
            <li>Policy service</li>
            <li>Cookies Policy</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Footer;

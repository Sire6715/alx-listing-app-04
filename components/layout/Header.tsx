import React from "react";
import { Button } from "../common/Button";
import Image from "next/image";
import { icons, propertyTypeIconsMap } from "@/constants";
import { IMAGE_PATHS } from "@/constants";
import { Quicksand } from "next/font/google";
import House from "../common/Houses";

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
});

const Header: React.FC = () => {
  return (
    <div className={`${quicksand.className}`}>
      <div className="flex items-center align-middle justify-around lg:justify-center pt-[3rem] pb-[0.5rem] px-2 lg:py-2 bg-[#34967C] gap-4">
        <Image src={icons.case} alt={icons.case} height={20} width={20} />
        <p className="text-[12px] w-[%50] lg:text-[14px] ">
          Overseas trip? Get the latest information on travel guides
        </p>
        <Button
          style={
            "bg-[#161117] no-wrap text-[12px] w-[30%] lg:w-[8%] lg:text-[14px] px-4 py-2 no-wrap lg:px-6 lg:py-2 ml-2 rounded-full"
          }
          text={"More Info"}
        />
      </div>
      <div className="flex justify-between items-center py-[1rem] px-[2rem]">
        <div className="hidden lg:block lg:w-[15%]">
          <Image
            src={IMAGE_PATHS.footer_logo}
            alt={IMAGE_PATHS.footer_logo}
            height={70}
            width={70}
          />
        </div>
        <div className="flex justify-between lg:grid grid-cols-6 p-2 xs:w-[45%] lg:w-[55%] gap-4 xl:gap-7 border border-[#F6F6F6] rounded-full text-black">
          <ul className="col-span-2 #E9E9E9 lg:border-0 lg:border-r-2 border-r-[#E9E9E9]  lg:mr-0">
            <li className="text-[14px] cursor-pointer lg:block hidden">
              Location
            </li>
            <li className="text-[14px] cursor-pointer lg:hidden block">
              Where to
            </li>
            <li className="text-[13px] text-[#BEBEBE]">
              <span className="hidden lg:block">Search for destination</span>
              <div className="flex lg:hidden gap-3">
                <span>Location</span>
                <span>•</span>
                <span>Date</span>
                <span>•</span>
                <span>Add guest</span>
              </div>
            </li>
          </ul>
          <ul className="hidden lg:block col-span-1 border-0 border-r-2 border-r-[#E9E9E9]">
            <li className="text-[14px] cursor-pointer ">Check in</li>
            <li className="text-[13px] text-[#BEBEBE]">Add date</li>
          </ul>
          <ul className="hidden lg:block col-span-1 border-0 border-r-2 border-r-[#E9E9E9]">
            <li className="text-[14px] cursor-pointer">Check out</li>
            <li className="text-[13px] text-[#BEBEBE]">Add date</li>
          </ul>
          <ul className="hidden lg:block col-span-1 border-0 border-r-2 border-r-[#E9E9E9]">
            <li className="text-[14px] cursor-pointer">People</li>
            <li className="text-[13px] text-[#BEBEBE]">Add guest</li>
          </ul>
          <div className="col-span-1 flex flex-col justify-center align-middle items-center">
            <div className="bg-[#FFA800] lg:w-[20%] h-fit rounded-full">
              <Image
                src={icons.search}
                alt={icons.search}
                height={30}
                width={30}
                className="p-1"
              />
            </div>
          </div>
        </div>
        <div className="hidden md:hidden xl:flex gap-2 lg:w-[15%]">
          <Button
            style={"bg-[#34967C] w-[50%] py-2 text-[17px] rounded-full"}
            text={"Sign in"}
          />
          <Button
            style={
              "border border-[#ECECEC] text-[17px] text-black px-6 w-[50%] rounded-full"
            }
            text={"Sign up"}
          />
        </div>
        <div className="block xl:hidden bg-[#34967C] h-fit rounded-full">
          <Image
            src={icons.profile}
            alt={icons.profile}
            height={33}
            width={33}
            className="p-1"
          />
        </div>
      </div>
      <div className="flex mb-8 mt-4 no-scrollbar  overflow-hidden gap-8 overflow-x-scroll  justify-between items-center px-4 py-2">
        {Object.entries(propertyTypeIconsMap).map(([value]) => (
          <House key={value} iconString={value} />
        ))}
      </div>
    </div>
  );
};

export default Header;

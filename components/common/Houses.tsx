import { HouseProps } from "@/interfaces";
import { propertyTypeIconsMap } from "@/constants";
import Image from "next/image";

export const House = ({
  iconString,
  width = 34,
  height = 34,
}: HouseProps) => {
  const icon = propertyTypeIconsMap[iconString];

  if (!icon) {
    console.error(`Icon for ${iconString} not found.`);
    return null;
  }

  return (
    <div className={`flex flex-col items-center`}>
      <Image
        src={icon}
        alt={iconString}
        width={width}
        height={height}
      />
      <span className="ml-2 text-[#616161] font-medium text-sm">{iconString}</span>
    </div>
  );
};

export default House;

import React from "react";

export const OurServiceCard = ({ icon, title, description }) => {
  return (
    <div className="max-w-[307px]">
      <div className="p-[13px] w-[50px] h-[50px] rounded-[5px] mb-4 bg-[#F2C033]">
        <img src={icon} />
      </div>
      <h5 className="mb-2 font-poppins font-medium text-[16px]">{title}</h5>
      <p className="font-poppins font-light text-[14px]">{description}</p>
    </div>
  );
};

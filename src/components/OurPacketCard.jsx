import React from "react";

export const OurPacketCard = ({ title, items }) => {
  return (
    <div>
      <h3 className="mb-6 text-center font-poppins font-semibold text-[24px]">
        {title}
      </h3>
      {items.map((item, index) => {
        return (
          <div key={index} className="flex items-center gap-x-4 mb-4">
            <div className="flex justify-center items-center p-[6px] w-[35px] h-[35px] bg-[#F4C237] group-hover:bg-[#ffffff] transition-all duration-500 ease-in-out rounded-full">
              <img src={item.icon} />
            </div>
            <p className="font-poppins font-normal text-[16px]">
              {item.description}
            </p>
          </div>
        );
      })}
      <div className="flex justify-center items-center">
        <div className="mt-8 px-[13px] py-[10px] group-hover:bg-[#045285] group-hover:text-[#ffffff] bg-[#F4C237] transition-all duration-500 ease-in-out flex justify-center items-center rounded-[5px] max-w-[97px] font-roboto font-medium text-[16px]">
          Beli Kelas
        </div>
      </div>
    </div>
  );
};

import React from "react";
import { OurPacketCard } from "./OurPacketCard";
import { ourPacketItems } from "../utils";

export const OurPacket = () => {
  return (
    <section className="mt-[96px]">
      <div className="max-w-[638px] mx-auto text-center mb-6">
        <h3 className="font-medium text-[36px] font-poppins mb-4">
          Pilih Paket
        </h3>
        <p className="font-roboto text-[16px]">
          Quisque aliquam, faucibus est massa phasellus turpis pellentesque nam
          tristique. Facilisi varius sed ridiculus cras lacus. Elementum in in
          convallis sit vitae donec amet.
        </p>
      </div>
      <div className="mb-[96px] flex justify-center items-center gap-x-6">
        {/* card here */}
        {ourPacketItems.map((ourPacketItem) => {
          return (
            <div
              key={ourPacketItem.id}
              className="max-w-[417px] h-auto bg-[#FEF7E5] rounded-[15px] p-4 hover hover:bg-[#F4C237] transition-all duration-500 ease-in-out group"
            >
              <OurPacketCard
                title={ourPacketItem.title}
                items={ourPacketItem.items}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
};

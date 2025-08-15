import React from "react";
import OurMemberIcon from "../assets/ourmember-image.svg";
import Profile from "../assets/profile.svg";

export const OurMember = () => {
  return (
    <section className="mb-[96px]">
      <div className="flex items-center gap-x-28">
        <div className="flex-1 max-w-[638px]">
          <h3 className="font-semibold font-poppins text-[32px] max-w-[505px]">
            Apa yang member kami katakan
          </h3>
          <p className="font-normal font-poppins text-[16px] text-left">
            “Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tempor,
            nulla iaculis eget id arcu est cras. Purus at interdum est in lorem
            aliquam. Arcu, enim purus cras commodo aliquam purus a, justo nulla.
            Quis duis vulputate egestas dictum et in risus curabitur enim. Risus
            non semper pellentesque ornare accumsan malesuada. Risus leo erat
            neque rhoncus egestas id imperdiet. Dictum sed tristique lacus, ut
            vulputate dapibus elit. Gravida donec amet, non donec praesent diam
            gravida.”
          </p>
          <div className="flex items-center gap-x-[19px] mt-6">
            <img src={Profile} />
            <div>
              <div className="font-normal font-poppins text-[16px]">
                Davis Franci
              </div>
              <div className="font-light font-poppins text-[14px]">
                Palembang, Sumatera Selatan
              </div>
            </div>
          </div>
        </div>
        <div>
          <img src={OurMemberIcon} />
        </div>
      </div>
    </section>
  );
};

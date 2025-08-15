import React from "react";

export const Footer = () => {
  return (
    <section>
      <div className="flex items-start justify-between bg-[#FAE3A4] px-[70px] py-8">
        <div className="flex flex-col justify-center">
          <div className="font-rubik font-bold text-[36px] mb-6">
            Hangeul<span className="text-[#EC7589]">in</span>
          </div>
          <div className="font-poppins font-normal text-[16px] max-w-[307px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna
            sollicitudin malesuada cras egestas gravida. Quis potenti
            suspendisse aliquet consectetur egestas et.
          </div>
        </div>
        <div className="font-poppins max-w-[171px]">
          <div className="font-medium text-[18px] mb-6">Legalitas</div>
          <div className="font-normal text-[16px] mb-3">Kebijakan Privasi</div>
          <div className="font-normal text-[16px]">Persyaratan Layanan</div>
        </div>
        <div className="font-poppins max-w-[76px]">
          <div className="font-medium text-[18px] mb-6">Jelajahi</div>
          <div className="font-normal text-[16px] mb-3">Kursus</div>
          <div className="font-normal text-[16px] mb-3">Beasiswa</div>
          <div className="font-normal text-[16px]">Tour</div>
        </div>
        <div className="font-poppins max-w-[116px]">
          <div className="font-medium text-[18px] mb-6">Perusahaan</div>
          <div className="font-normal text-[16px] mb-3">Hubungi Kami</div>
          <div className="font-normal text-[16px]">Tentang Kami</div>
        </div>
        <div className="max-w-[307px] font-poppins">
          <div className="font-medium text-[18px] mb-6">Newsletter</div>
          <div className="font-normal text-[16px] mb-3">
            Dapatkan pembaruan yang menarik dari kami
          </div>
          <div>
            <div>
              <input
                placeholder="email disini..."
                className="px-4 py-[10px] mb-3 w-[307px]"
              />
              <div className="bg-gradient-to-b from-[#056AAD] to-[#045285] px-[13px] py-[10px] rounded-[5px] font-roboto font-medium text-[16px] text-[#ffffff] w-[98px]">
                Subscribe
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

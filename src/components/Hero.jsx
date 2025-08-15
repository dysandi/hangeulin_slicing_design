import React from "react";
import Courses from "../assets/courses-image.svg";

export const Hero = () => {
  return (
    <section className="mt-[36px]">
      <div className="flex items-center justify-between gap-x-[91px]">
        <div className="w-2/5">
          <h2 className="font-medium font-rubik text-[42px]">
            Solusi <span className="text-[#045285]">Terbaik</span> Untuk Belajar
            Bahasa Korea
          </h2>
          <div className="font-poppins font-light text-[16px] mb-[28px]">
            <p>Kursus online gratis yang menyediakan</p>
            <p>beragam fasilitas dan dapat membantu dalam</p>
            <p>mengasah kemampuan berbahasa koreamu</p>
          </div>
          <div className="px-[13px] py-[10px] bg-[#F2C033] rounded-[5px] font-roboto font-medium text-[16px] w-1/3">
            Gabung Sekarang
          </div>
        </div>
        <div className="w-3/5">
          <img src={Courses} className="max-w-full h-auto" />
        </div>
      </div>
    </section>
  );
};

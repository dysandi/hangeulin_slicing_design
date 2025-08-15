import React from "react";

export const Navbar = () => {
  return (
    <header className="pt-[42px]">
      <div className="w-[459px] h-[459px] bg-[#F494B1] rounded-full absolute top-[-202px] left-[-240px] bg-opacity-60 blur-2xl shadow-[0_0_50px_20px_rgba(244,148,177,0.5)]"></div>
      <nav className="flex justify-between items-center">
        <div className="font-rubik font-bold text-5xl z-30">
          Hangeul<span className="text-[#F2C033]">in</span>
        </div>
        <div className="flex gap-x-6 font-poppins text-[16px] font-medium">
          <div>Kursus</div>
          <div>Beasiswa</div>
          <div>Travel</div>
          <div>Tentang Kami</div>
        </div>
        <div className="flex items-center font-poppins text-[16px] gap-x-6">
          <div className="font-medium px-[13px] py-[10px] bg-[#F2C033] rounded-[5px]">
            Masuk
          </div>
          <div className="font-normal">Daftar</div>
        </div>
      </nav>
    </header>
  );
};

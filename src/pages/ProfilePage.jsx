import React from "react";
import avatar from "../assets/pfp.png";

export function ProfilePage() {
  return (
    <div className='flex flex-col items-center justify-center h-[812px] bg-white'>
      <div className="flex h-20 w-[375px] items-center border border-[#00000007] bg-white">
        <p className="ml-3 text-[18px] font-medium text-[#1D2226]">Account Setting</p>
      </div>

      <div className="flex w-[370px] h-screen flex-col gap-6 border border-gray-300 bg-[#F7F8F9] shadow-sm p-6">
        <div className="flex gap-5 items-start">
          <img src={avatar} alt='profile' className="w-20 h-20 rounded-full" />
          <div>
            <p className="text-[15px] font-semibold text-[#1D2226]">Marry Doe</p>
            <p className="text-[14px] text-[#1D2226]">Marry@Gmail.com</p>
          </div>
        </div>

        <div>
          <p className="text-[14px] text-[#1D2226]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Id cum
            ducimus cupiditate beatae quos, in quaerat tenetur vel.
          </p>
        </div>

        <div className="border-t border-dashed border-gray-400 -mx-6"></div>
      </div>
    </div>
  );
}

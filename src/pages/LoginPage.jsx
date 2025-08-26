import React from "react";
import { Link } from "react-router-dom";

export const LoginPage = function Login() {
  return (
    <div className='flex h-[812px] items-center justify-center bg-white'>
      <div className='relative flex h-[812px] w-[375px] flex-col rounded-lg bg-[#F7F8F9] border-gray-600 shadow-sm p-6'>
        <div className='flex flex-col justify-between w-full h-full'>
          <div>
            <h1 className='text-[28px] font-medium text-[#1D2226] mb-[14px]'>
              Signin to your PopX Account
            </h1>
            <p className="text-[18px] font-normal text-[#1D2226] mb-[33px]">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Unde,
              reprehenderit?
            </p>

            <div>
              <div className='relative w-full mb-[23px]'>
                <input
                  id='email-field'
                  type='email'
                  placeholder="Email"
                  className='w-full px-4 py-3 border border-[#CBCBCB] rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500'
                />
                <label
                  className='absolute left-3 -top-2.5 px-1 text-[13px] bg-[#F7F8F9]'
                >
                  <span className='text-[#6C25FF]'>Email Address</span>
                  <span className='text-[#DD4A3D]'>*</span>
                </label>
              </div>

              <div className='relative w-full mb-[14px]'>
                <input
                  id='password-field'
                  type='password'
                  placeholder="Password"
                  className='w-full px-4 py-3 border border-[#CBCBCB] rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500'
                />
                <label
                  className='absolute left-3 -top-2.5 px-1 text-[13px] bg-[#F7F8F9]'
                >
                  <span className='text-[#6C25FF]'>Password</span>
                  <span className='text-[#DD4A3D]'>*</span>
                </label>
              </div>

              <Link to='/profile'>
                <button
                  className='w-full py-2 text-[16px] font-medium text-white rounded-lg bg-[#CBCBCB] hover:bg-violet-500 transition mb-3'
                >
                  Login
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React from "react";
import { Link as RouterLink } from "react-router-dom";

export function SignupPage() {
  return (
    <div className="flex items-center justify-center h-[812px] bg-white">
      <div className="relative flex flex-col w-[375px] h-[812px] rounded-lg border-gray-600 bg-[#F7F8F9] shadow-sm p-6">
        <div className="flex flex-col h-full w-full justify-between">
          <div>
            <h1 className="mb-[31px] text-[28px] font-medium text-[#1D2226]">
              Create your PopX Account
            </h1>

            <div>
              <div className="relative w-full h-[40px] mb-[29px]">
                <input
                  id="fullname"
                  type="text"
                  placeholder="Full Name"
                  className="w-full px-4 py-3 border border-[#CBCBCB] rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                />
                <label
                  className="absolute -top-2.5 left-3 px-1 text-[13px] bg-[#F7F8F9]"
                >
                  <span className="text-[#6C25FF]">Full Name</span>
                  <span className="text-[#DD4A3D]">*</span>
                </label>
              </div>

              <div className="relative w-full h-[40px] mb-[29px]">
                <input
                  id="phone"
                  type="tel"
                  placeholder="Phone number"
                  className="w-full px-4 py-3 border border-[#CBCBCB] rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                />
                <label
                  className="absolute -top-2.5 left-3 px-1 text-[13px] bg-[#F7F8F9]"
                >
                  <span className="text-[#6C25FF]">Phone Number</span>
                  <span className="text-[#DD4A3D]">*</span>
                </label>
              </div>

              <div className="relative w-full h-[40px] mb-[29px]">
                <input
                  id="email"
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 border border-[#CBCBCB] rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                />
                <label
                  className="absolute -top-2.5 left-3 px-1 text-[13px] bg-[#F7F8F9]"
                >
                  <span className="text-[#6C25FF]">Email Address</span>
                  <span className="text-[#DD4A3D]">*</span>
                </label>
              </div>

              <div className="relative w-full h-[40px] mb-[29px]">
                <input
                  id="password"
                  type="password"
                  placeholder="Password"
                  className="w-full px-4 py-3 border border-[#CBCBCB] rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                />
                <label
                  className="absolute -top-2.5 left-3 px-1 text-[13px] bg-[#F7F8F9]"
                >
                  <span className="text-[#6C25FF]">Password</span>
                  <span className="text-[#DD4A3D]">*</span>
                </label>
              </div>

              <div className="relative w-full h-[40px] mb-[18px]">
                <input
                  id="company"
                  type="text"
                  placeholder="Company Name"
                  className="w-full px-4 py-3 border border-[#CBCBCB] rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500"
                />
                <label
                  className="absolute -top-2.5 left-3 px-1 text-[13px] bg-[#F7F8F9]"
                >
                  <span className="text-[#6C25FF]">Company Name</span>
                </label>
              </div>

              <div>
                <p className="text-[13px]">
                  Are you an Agency? <span className="text-[#DD4A3D]">*</span>
                </p>
                <div className="flex">
                  <label className="flex items-center me-4 text-[14px] font-normal">
                    <input
                      type="radio"
                      value="Yes"
                      name="agency"
                      className="w-4 h-4"
                    />
                    <span className="ml-2">Yes</span>
                  </label>

                  <label className="flex items-center me-4 text-[14px] font-normal">
                    <input
                      type="radio"
                      value="No"
                      name="agency"
                      className="w-4 h-4"
                    />
                    <span className="ml-2">No</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <RouterLink to="/profile">
            <button className="w-full py-2 mb-3 text-[16px] font-medium text-white rounded-lg bg-[#6C25FF] hover:bg-violet-800 transition">
              Create Account
            </button>
          </RouterLink>
        </div>
      </div>
    </div>
  );
}

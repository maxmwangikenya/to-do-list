import React from 'react';
import loginImg from '../assets/logo.jpg';

export default function Login() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 h-screen w-full">
      {/* Left Side — Image (hidden on mobile) */}
      <div className="hidden sm:flex items-center justify-center bg-gray-900">
        <img
          className="w-[60%] h-[50%] object-contain"
          src={loginImg}
          alt="Brand visual"
        />
      </div>

      {/* Right Side — Fully centered form */}
      <div className="flex items-center justify-center p-10 bg-gray-800">
        <form className="w-full max-w-[280px] rounded-lg bg-gray-900 p-8 space-y-8">
          <h2 className="text-2xl font-bold text-white text-center">SIGN IN</h2>

          <div className="flex flex-col text-gray-400">
            <label className="text-sm mb-1">Username</label>
            <input
              className="rounded-md bg-gray-700 p-2 text-sm focus:outline-none focus:bg-gray-800"
              type="text"
            />
          </div>

          <div className="flex flex-col text-gray-400">
            <label className="text-sm mb-1">Password</label>
            <input
              className="rounded-md bg-gray-700 p-2 text-sm focus:outline-none focus:bg-gray-800"
              type="password"
            />
          </div>

          <div className="flex justify-between text-xs text-gray-400">
            <label className="flex items-center">
              <input className="mr-1 w-3 h-3" type="checkbox" />
              Remember Me
            </label>
            <button type="button" className="hover:text-white">Forgot?</button>
          </div>

          <button className="w-full py-2 bg-teal-500 hover:bg-teal-600 text-white font-medium rounded-md text-sm transition">
            SIGN IN
          </button>
        </form>
      </div>
    </div>
  );
}
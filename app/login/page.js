"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";


export default function Registration() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handSubmit = async (e) => {
    e.preventDefault();
    const response = await axios.post('/api/login', {
      email,
      password
    })
    if (response.data.message === 'success') {
      router.push('/home');
    }
      
  }


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 p-4 relative overflow-hidden">
      {/* Phone-themed background patterns */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute top-10 left-10 w-32 h-48 border-4 border-white rounded-3xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-56 border-4 border-white rounded-3xl rotate-12"></div>
        <div className="absolute top-1/3 right-1/4 w-24 h-36 border-4 border-white rounded-2xl -rotate-6"></div>
      </div>

      {/* Floating dots pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
        <div className="absolute bottom-40 right-1/3 w-3 h-3 bg-cyan-400 rounded-full animate-pulse delay-300"></div>
        <div className="absolute top-1/2 left-1/3 w-2 h-2 bg-indigo-400 rounded-full animate-pulse delay-500"></div>
      </div>

      <form
        onSubmit={handSubmit}
        className="relative bg-gradient-to-br from-white/95 to-blue-50/95 backdrop-blur-lg p-8 rounded-3xl shadow-2xl w-full max-w-md space-y-6 border-2 border-blue-200/50">
        
        {/* Phone icon header */}
        <div className="text-center space-y-3">
          <div className="inline-block bg-gradient-to-br from-blue-600 to-cyan-600 p-4 rounded-2xl shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-700 to-cyan-600 bg-clip-text text-transparent">
            Phone Shop Login
          </h1>
          <p className="text-gray-600 text-sm font-medium">Welcome back! Login to continue shopping</p>
        </div>

        <div className="flex flex-col space-y-2">
          <label className="text-sm font-bold text-gray-700 tracking-wide flex items-center gap-2">
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="your.email@example.com"
            onChange={(e) => setEmail(e.target.value)}
            required
            className="bg-white border-2 border-gray-300 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-300 hover:border-blue-400 shadow-sm"
          />
        </div>

        <div className="flex flex-col space-y-2">
          <label className="text-sm font-bold text-gray-700 tracking-wide flex items-center gap-2">
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter Your Password"
            onChange={(e) => setPassword(e.target.value)}
            required
            className="bg-white border-2 border-gray-300 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-300 hover:border-blue-400 shadow-sm"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3.5 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
          </svg>
          Login Now
        </button>

        <div className="text-center pt-2">
          <p className="text-sm text-gray-600">
            Best deals on mobiles & accessories 📱
          </p>
        </div>
      </form>
    </div>
  );
}
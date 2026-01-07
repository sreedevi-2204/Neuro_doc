'use client';

import { AIDoctorAgents } from '@/app/shared/list';
import React from 'react';
import DoctorAgentCard from './DoctorAgentCard';

export default function DoctorsAgentList() {
  return (
    <section className="mt-16 px-6 md:px-12 lg:px-24 py-16 bg-gradient-to-b from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 rounded-3xl shadow-xl border border-gray-200 dark:border-gray-700 max-w-7xl mx-auto">
      
      {/* Header Section */}
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-gray-100 tracking-tight drop-shadow-sm">
          AI Specialist Doctors
        </h2>
        <p className="text-gray-700 dark:text-gray-300 mt-4 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
          Explore our advanced AI medical specialists — providing expert guidance, 
          personalized insights, and compassionate care whenever you need.
        </p>
        <div className="mt-6 w-28 h-1.5 bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500 mx-auto rounded-full shadow-md" />
      </div>

      {/* Doctor Grid */}
      <div className="grid gap-8 sm:gap-10 md:gap-12 lg:gap-14 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 place-items-center">
        {AIDoctorAgents.map((doctor: any, index) => (
          <div
            key={index}
            className="hover:scale-[1.07] hover:-translate-y-2 transition-transform duration-300 ease-out"
          >
            <DoctorAgentCard doctorAgent={doctor} />
          </div>
        ))}
      </div>
    </section>
  );
}

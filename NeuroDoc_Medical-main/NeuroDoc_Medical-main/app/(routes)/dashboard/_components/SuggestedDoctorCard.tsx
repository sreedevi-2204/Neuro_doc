"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { doctorAgent } from "./DoctorAgentCard"

type Props = {
  doctorAgent: doctorAgent
  setSelectedDoctor: (doctor: doctorAgent) => void
  selectedDoctor: doctorAgent | null | undefined
}

const SuggestedDoctorCard: React.FC<Props> = ({
  doctorAgent,
  setSelectedDoctor,
  selectedDoctor,
}) => {
  const imageUrl = doctorAgent.image?.startsWith("http")
    ? doctorAgent.image
    : `/${doctorAgent.image}`

  const isSelected = selectedDoctor?.id === doctorAgent.id

  return (
    <motion.div
      onClick={() => setSelectedDoctor(doctorAgent)}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      className={`
        relative flex flex-col items-center justify-between text-center
        rounded-3xl p-5 cursor-pointer transition-all duration-300 
        backdrop-blur-md border 
        ${
          isSelected
            ? "border-blue-500 shadow-[0_0_25px_rgba(37,99,235,0.3)] bg-gradient-to-b from-blue-50 via-white to-blue-100"
            : "border-gray-200 hover:border-blue-400 hover:shadow-[0_0_20px_rgba(37,99,235,0.15)] bg-white/60"
        }
      `}
    >
      {/* Gradient glow ring when selected */}
      {isSelected && (
        <motion.div
          layoutId="selected-glow"
          className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-200/40 via-white/40 to-blue-100/40 blur-2xl -z-10"
        />
      )}

      {/* Doctor Image */}
      <motion.div
        className="relative w-[80px] h-[80px] rounded-full overflow-hidden mb-3 shadow-md"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Image
          src={imageUrl}
          alt={doctorAgent?.specialist}
          width={80}
          height={80}
          className="object-cover w-full h-full rounded-full border border-blue-100"
        />

        {/* Small blue ring when selected */}
        {isSelected && (
          <div className="absolute inset-0 rounded-full border-2 border-blue-500 animate-pulse" />
        )}
      </motion.div>

      {/* Doctor Info */}
      <motion.h2
        className={`font-semibold text-base ${
          isSelected ? "text-blue-800" : "text-gray-800"
        }`}
      >
        {doctorAgent?.specialist}
      </motion.h2>

      <motion.p
        className="text-xs text-gray-600 mt-2 leading-snug line-clamp-2 max-w-[180px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        {doctorAgent?.description}
      </motion.p>

      {/* Selection Badge */}
      {isSelected && (
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-3 text-[11px] font-semibold text-blue-700 bg-blue-100 px-3 py-1 rounded-full shadow-sm"
        >
          Selected
        </motion.span>
      )}
    </motion.div>
  )
}

export default SuggestedDoctorCard

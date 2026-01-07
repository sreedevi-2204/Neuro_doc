"use client";

import React, { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { IconInfoCircle } from "@tabler/icons-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export type doctorAgent = {
  id: number
  specialist: string
  description: string
  image: string
  agentPrompt: string
  voiceId?: string
}

type Props = {
  doctorAgent: doctorAgent
}

function DoctorAgentCard({ doctorAgent }: Props) {
  const [open, setOpen] = useState(false)

  const imageUrl = doctorAgent.image?.startsWith("http")
    ? doctorAgent.image
    : `/${doctorAgent.image || "default-doctor.png"}`

  return (
    <div className="group relative rounded-2xl border border-gray-200 bg-gradient-to-b from-white to-blue-50 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
      {/* Image Section */}
      <div className="relative w-full h-[200px] overflow-hidden rounded-t-2xl">
        <Image
          src={imageUrl}
          alt={doctorAgent.specialist}
          width={300}
          height={300}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>

      {/* Content Section */}
      <div className="p-4 text-center">
        <h2 className="font-semibold text-lg text-gray-800 group-hover:text-blue-700 transition-colors duration-300">
          {doctorAgent.specialist}
        </h2>
        <p className="mt-2 text-sm text-gray-600 line-clamp-2">
          {doctorAgent.description}
        </p>

        {/* Learn More Dialog Trigger */}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              className="w-full mt-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-indigo-700 hover:to-blue-700 text-white font-medium rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Learn More
              <IconInfoCircle className="ml-2 w-4 h-4" />
            </Button>
          </DialogTrigger>
          {/* Modal Content */}
          <DialogContent className="max-w-lg bg-gradient-to-b from-white to-blue-50 border border-blue-100 shadow-2xl rounded-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-blue-700 text-center">
                {doctorAgent.specialist}
              </DialogTitle>
              <DialogDescription>
                <div className="flex flex-col items-center mt-4">
                  <Image
                    src={imageUrl}
                    alt={doctorAgent.specialist}
                    width={120}
                    height={120}
                    className="rounded-full shadow-lg border-4 border-blue-100 mb-3"
                  />
                  <p className="text-gray-700 text-center px-3 leading-relaxed">
                    {doctorAgent.description}
                  </p>

                  {/* Professional Message */}
                  <p className="mt-5 text-center text-sm text-blue-700 font-medium italic bg-blue-100/60 py-2 px-4 rounded-lg shadow-sm">
                    Dedicated to providing compassionate and expert care for every patient.
                  </p>

                  {/* Optional Voice ID */}
                  {doctorAgent.voiceId && (
                    <p className="mt-3 text-xs text-gray-500 italic">
                      Voice Profile ID: {doctorAgent.voiceId}
                    </p>
                  )}
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

export default DoctorAgentCard

"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight, Loader2, Stethoscope, Sparkles } from "lucide-react";
import axios from "axios";
import { useRouter } from "next/navigation";
import SuggestedDoctorCard from "./SuggestedDoctorCard";
import { motion, AnimatePresence } from "framer-motion";
import { doctorAgent } from "./DoctorAgentCard";

function AddNewSessionDialog() {
  const [note, setNote] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<doctorAgent | null>(null);
  const [suggestedDoctors, setSuggestedDoctors] = useState<doctorAgent[] | null>(
    null
  );
  const router = useRouter();

  const OnClickNext = async () => {
    try {
      setLoading(true);
      const result = await axios.post("/api/suggest-doctors", { notes: note });

      const suggested: doctorAgent[] = result.data;
      setSuggestedDoctors(suggested);
      setSelectedDoctor(suggested.length === 1 ? suggested[0] : null);
    } catch (error) {
      console.error("Error fetching doctor suggestions:", error);
    } finally {
      setLoading(false);
    }
  };

  const onStartConsultation = async () => {
    if (!selectedDoctor) return;

    setLoading(true);
    const result = await axios.post("/api/session-chat", {
      notes: note,
      selectedDoctor: selectedDoctor,
    });

    if (result.data?.sessionId) {
      router.push("/dashboard/medical-agent/" + result.data.sessionId);
    }
    setLoading(false);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="mt-6 bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg hover:scale-105 transition-transform duration-300">
          <Stethoscope className="mr-2 h-4 w-4" /> Start Consultation
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-3xl bg-gradient-to-b from-white to-blue-50 border border-blue-100 shadow-2xl rounded-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl font-bold text-blue-700">
            <Sparkles className="h-5 w-5 text-cyan-500" />
            {suggestedDoctors ? "Select a Doctor" : "Describe Your Symptoms"}
          </DialogTitle>

          <DialogDescription asChild>
            <div className="mt-4">
              <AnimatePresence mode="wait">
                {!suggestedDoctors ? (
                  // STEP 1: Notes Input
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-gray-600 mb-3 text-sm">
                      Please provide a brief description of your symptoms or any
                      medical concerns.
                    </p>
                    <Textarea
                      placeholder="E.g. I have had frequent headaches for the past week..."
                      className="h-[180px] mt-2 resize-none shadow-inner border-blue-200 focus:border-blue-400"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                    />
                  </motion.div>
                ) : (
                  // STEP 2: Doctor Suggestions
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-gray-600 mb-4 text-sm">
                      Based on your symptoms, we recommend the following
                      specialists:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                      {suggestedDoctors.map((doctor, index) => (
                        <SuggestedDoctorCard
                          doctorAgent={doctor}
                          key={index}
                          setSelectedDoctor={setSelectedDoctor}
                          selectedDoctor={selectedDoctor}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="mt-6 flex justify-between">
          <DialogClose asChild>
            <Button variant="outline" className="hover:bg-red-50 hover:text-red-600">
              Cancel
            </Button>
          </DialogClose>

          {!suggestedDoctors ? (
            <Button
              disabled={!note || loading}
              onClick={OnClickNext}
              className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:scale-105 transition-transform duration-300"
            >
              Next{" "}
              {loading ? (
                <Loader2 className="animate-spin ml-2 h-4 w-4" />
              ) : (
                <ArrowRight className="ml-2 h-4 w-4" />
              )}
            </Button>
          ) : (
            <Button
              disabled={!selectedDoctor || loading}
              onClick={onStartConsultation}
              className="bg-gradient-to-r from-green-600 to-emerald-400 text-white hover:scale-105 transition-transform duration-300"
            >
              Start Consultation{" "}
              {loading ? (
                <Loader2 className="animate-spin ml-2 h-4 w-4" />
              ) : (
                <ArrowRight className="ml-2 h-4 w-4" />
              )}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default AddNewSessionDialog;

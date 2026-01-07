"use client"
import axios from "axios"
import { useParams, useRouter } from "next/navigation"
import React, { useEffect, useCallback, useState, useRef } from "react"
import { doctorAgent } from "../../_components/DoctorAgentCard"
import { Circle, Loader, PhoneCall, PhoneOff } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import Vapi from "@vapi-ai/web"
import { toast } from "sonner"
import { motion, AnimatePresence } from "framer-motion" 

const AZURE_VOICE_MAP: { [key: string]: string } = {
  Abeo: "en-US-AndrewMultilingualNeural",
  Liam: "en-GB-RyanNeural",
  Rehaan: "en-IN-PrabhatNeural",
  Jason: "en-US-JasonNeural",
  Oliver: "en-GB-OliverNeural",
  Aashi: "en-IN-MadhurimaNeural",
  Kavya: "en-IN-NeerjaNeural",
  Cora: "en-US-AriaNeural",
  Sara: "en-US-SaraNeural",
  Jane: "en-US-JennyMultilingualNeural",
}

type SessionDetail = {
  id: number
  notes: string
  sessionId: string
  report: JSON
  selectedDoctor: doctorAgent
  createdOn: string
}

type Message = {
  role: string
  text: string
}

function MedicalVoiceAgent() {
  const { sessionId } = useParams()
  const [sessionDetail, setSessionDetail] = useState<SessionDetail>()
  const [callStarted, setCallStarted] = useState(false)
  const [vapiInstance, setVapiInstance] = useState<any>(null)
  const [currentRole, setCurrentRole] = useState<string | null>(null)
  const [liveTranscript, setLiveTranscript] = useState<string>("")
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [seconds, setSeconds] = useState(0) // ⏱ Timer state
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const router = useRouter()

  // ⏱ Convert seconds -> MM:SS format
  const formatTime = (sec: number) => {
    const minutes = Math.floor(sec / 60)
    const remainingSeconds = sec % 60
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
      .toString()
      .padStart(2, "0")}`
  }

  const getSessionDetails = useCallback(async () => {
    try {
      const result = await axios.get(`/api/session-chat?sessionId=${sessionId}`)
      setSessionDetail(result.data)
    } catch (err) {
      console.error("Error fetching session details:", err) 
    }
  }, [sessionId])

  useEffect(() => {
    if (sessionId) getSessionDetails()
  }, [sessionId, getSessionDetails])

  const imageUrl = sessionDetail?.selectedDoctor?.image
    ? sessionDetail.selectedDoctor.image.startsWith("http") ||
      sessionDetail.selectedDoctor.image.startsWith("/")
      ? sessionDetail.selectedDoctor.image
      : `/${sessionDetail.selectedDoctor.image}`
    : ""

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current)
    setSeconds(0)
    timerRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1)
    }, 1000)
  }

  const stopTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current)
  }

  const startCall = () => {
    if (!process.env.NEXT_PUBLIC_VAPI_API_KEY) {
      console.error("Missing NEXT_PUBLIC_VAPI_API_KEY")
      return
    }
    if (
      !sessionDetail?.selectedDoctor?.agentPrompt ||
      !sessionDetail.selectedDoctor.voiceId
    ) {
      console.error("Vapi Start Aborted: Missing agentPrompt or voiceId.")
      setLoading(false)
      return
    }

    const requiredVoiceId =
      AZURE_VOICE_MAP[sessionDetail.selectedDoctor.voiceId] ||
      sessionDetail.selectedDoctor.voiceId

    const vapi = new Vapi(process.env.NEXT_PUBLIC_VAPI_API_KEY)
    setVapiInstance(vapi)
    setLoading(true)

    const VapiAgentConfig = {
      name: "AI Medical Doctor Voice Agent",
      firstMessage:
        "Hi there! I'm your AI Medical Assistant. How are you feeling today?",
      transcriber: {
        provider: "assembly-ai",
        language: "en",
      },
      voice: {
        provider: "azure",
        voiceId: requiredVoiceId,
      },
      model: {
        provider: "openai",
        model: "gpt-5-nano",
        messages: [
          {
            role: "system",
            content: sessionDetail.selectedDoctor.agentPrompt,
          },
        ],
      },
    }

    //@ts-ignore
    vapi.start(VapiAgentConfig).catch((err) => {
      console.error("Vapi start failed:", err)
      setLoading(false)
      alert("Failed to connect to the voice agent.")
    })

    vapi.on("call-start", () => {
      setLoading(false)
      setCallStarted(true)
      startTimer() // ✅ Start timer when call begins
    })

    vapi.on("call-end", () => {
      setCallStarted(false)
      stopTimer() // ✅ Stop timer when call en   ds
    })

    vapi.on("message", (message: any) => {
      if (message.type === "transcript") {
        const { role, transcriptType, transcript } = message
        if (transcriptType === "partial") {
          setLiveTranscript(transcript)
          setCurrentRole(role)
        } else if (transcriptType === "final") {
          setMessages((prev) => [...prev, { role, text: transcript }])
          setLiveTranscript("")
          setCurrentRole(null)
        }
      }
    })
  }

  const endCall = async () => {
    try {
      setLoading(true)
      if (!vapiInstance) return
      if (vapiInstance.stop) await vapiInstance.stop()
      stopTimer()
      try {
        vapiInstance.off("call-start")
        vapiInstance.off("call-end")
        vapiInstance.off("message")
      } catch (e) {
        console.warn("Could not remove event listeners safely:", e)
      }
      setCallStarted(false)
      setVapiInstance(null)
      toast.success("Your Report is generated!")
      router.replace("/dashboard")
      const result = await GenerateReport()
      console.log("✅ JSON Report Generated:", result)
    } catch (err) {
      console.error("❌ Error during call end:", err)
    } finally {
      setLoading(false)
    }
  }

  const GenerateReport = async () => {
    const result = await axios.post("/api/medical-report", {
      messages,
      sessionDetail,
      sessionId,
    })
    return result.data
  }

  return (
    <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-50 via-white to-blue-100 shadow-2xl border border-blue-100 text-center font-[Poppins] min-h-[85vh] flex flex-col items-center justify-between">
      <motion.div
        className="flex flex-col items-center w-full"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex justify-between items-center w-full max-w-2xl mb-6">
          <h2 className="p-2 px-4 flex items-center gap-2 text-sm rounded-full border border-blue-200 bg-white/70 shadow-sm">
            <Circle
              className={`h-4 w-4 ${
                callStarted ? "text-green-500 animate-pulse" : "text-red-500"
              }`}
            />
            {callStarted ? "Connected to AI Doctor" : "Not Connected"}
          </h2>
          {/* 🕒 Timer Display */}
          <h2 className="font-bold text-lg text-gray-700">
            🕒 {formatTime(seconds)}
          </h2>
        </div>

        {sessionDetail && imageUrl && (
          <>
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <Image
                src={imageUrl}
                alt={sessionDetail.selectedDoctor?.specialist ?? "Doctor"}
                width={120}
                height={120}
                className="h-[110px] w-[110px] object-cover rounded-full border-4 border-blue-100 shadow-md"
              />
              {callStarted && (
                <div className="absolute inset-0 rounded-full border-2 border-blue-400 animate-ping opacity-50" />
              )}
            </motion.div>

            <h2 className="mt-3 text-xl font-semibold text-blue-800">
              {sessionDetail.selectedDoctor?.specialist}
            </h2>
            <p className="text-sm text-gray-500">
              🩺 Your AI Medical Voice Agent
            </p>

            <p className="mt-4 text-gray-600 max-w-lg text-sm italic">
              “I’m here to listen, analyze, and help you understand your
              symptoms better. Let’s begin your consultation.”
            </p>

            <div className="mt-10 overflow-y-auto max-h-[250px] w-full max-w-3xl text-left px-6 py-3 rounded-2xl bg-white/70 border border-blue-100 shadow-inner backdrop-blur-md">
              <AnimatePresence>
                {messages.slice(-4).map((msg, index) => (
                  <motion.p
                    key={index}
                    className={`p-2 rounded-xl mb-2 ${
                      msg.role === "assistant"
                        ? "bg-blue-100 text-blue-900 self-start"
                        : "bg-gray-100 text-gray-800 self-end"
                    }`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <strong>{msg.role}:</strong> {msg.text}
                  </motion.p>
                ))}
              </AnimatePresence>

              {liveTranscript && (
                <motion.p
                  className="text-blue-600 italic"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {currentRole}: {liveTranscript}
                </motion.p>
              )}
            </div>

            {!callStarted ? (
              <Button
                className="mt-12 bg-blue-600 text-white font-semibold px-6 py-3 rounded-full shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
                onClick={startCall}
                disabled={loading}
              >
                {loading ? (
                  <Loader className="animate-spin" />
                ) : (
                  <>
                    <PhoneCall className="mr-2" /> Start Consultation
                  </>
                )}
              </Button>
            ) : (
              <Button
                variant="destructive"
                className="mt-12 bg-red-500 text-white font-semibold px-6 py-3 rounded-full hover:bg-red-600 hover:scale-105 transition-all duration-300"
                onClick={endCall}
                disabled={loading}
              >
                {loading ? (
                  <Loader className="animate-spin" />
                ) : (
                  <>
                    <PhoneOff className="mr-2" /> End Call
                  </>
                )}
              </Button>
            )}
          </>
        )}
      </motion.div>
    </div>
  )
}

export default MedicalVoiceAgent

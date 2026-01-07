'use client';


import React from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { SessionHistoryItem } from "./HistoryTable"
import moment from "moment"

type Props = {
  record: SessionHistoryItem
}

export default function ViewReportDialog({ record }: Props) {
  const report = record.report

  if (!report) return null

  const handleDownload = () => {
    const content = `
      Medical Report
      ------------------------------
      Doctor: ${record.selectedDoctor?.specialist || "N/A"}
      User: ${report.user || "Anonymous"}
      Consulted On: ${record.createdOn ? moment(record.createdOn).format("LLL") : "N/A"}
      Agent: ${report.agent || "N/A"}

      Chief Complaint: ${report.chiefComplaint || "Not specified"}

      Summary: ${report.summary || "Not specified"}

      Symptoms: ${(report.symptoms || []).join(", ") || "Not specified"}

      Medications: ${(report.medicationsMentioned || []).join(", ") || "Not specified"}

      Recommendations: ${(report.recommendations || []).join(", ") || "Not specified"}

      Duration: ${report.duration || "Not specified"}
      Severity: ${report.severity || "Not specified"}
    `

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "AI_Medical_Report.txt"
    a.click()
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="text-blue-700 border-blue-500 hover:bg-blue-100">
          View Report
        </Button>
      </DialogTrigger>

      <DialogContent
        className="
          max-w-3xl 
          bg-gradient-to-b from-blue-50 to-blue-100 
          text-blue-900 
          border border-blue-200 
          shadow-xl 
          rounded-3xl 
          font-[Poppins]
          max-h-[80vh]
          overflow-y-auto
          px-6 py-6
        "
      >
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-extrabold text-blue-900 mb-2">
            🩺 Medical AI Report
          </DialogTitle>
        </DialogHeader>

        <DialogDescription asChild>
          <div className="mt-2 space-y-5 text-sm text-blue-800 leading-relaxed">
            {[
              {
                title: "Session Info",
                content: (
                  <div className="grid sm:grid-cols-2 gap-x-4 gap-y-2 mt-1">
                    <p>
                      <span className="font-semibold">Doctor:</span>{" "}
                      {record.selectedDoctor?.specialist || "N/A"}
                    </p>
                    <p>
                      <span className="font-semibold">User:</span>{" "}
                      {report.user || "Anonymous"}
                    </p>
                    <p>
                      <span className="font-semibold">Consulted On:</span>{" "}
                      {record.createdOn
                        ? moment(record.createdOn).format("LLL")
                        : "N/A"}
                    </p>
                    <p>
                      <span className="font-semibold">Agent:</span>{" "}
                      {report.agent || "N/A"}
                    </p>
                  </div>
                ),
              },
              {
                title: "Chief Complaint",
                content: <p>{report.chiefComplaint || "Not specified"}</p>,
              },
              {
                title: "Summary",
                content: <p>{report.summary || "Not specified"}</p>,
              },
              {
                title: "Symptoms",
                content: report.symptoms?.length ? (
                  <ul className="list-disc list-inside space-y-0.5">
                    {report.symptoms.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                ) : (
                  <p>Not specified</p>
                ),
              },
              {
                title: "Medications Mentioned",
                content: report.medicationsMentioned?.length ? (
                  <ul className="list-disc list-inside space-y-0.5">
                    {report.medicationsMentioned.map((m, i) => (
                      <li key={i}>{m}</li>
                    ))}
                  </ul>
                ) : (
                  <p>Not specified</p>
                ),
              },
              {
                title: "Recommendations",
                content: report.recommendations?.length ? (
                  <ul className="list-disc list-inside space-y-0.5">
                    {report.recommendations.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                ) : (
                  <p>Not specified</p>
                ),
              },
              {
                title: "Duration & Severity",
                content: (
                  <div className="grid sm:grid-cols-2 gap-x-4 mt-1">
                    <p>
                      <span className="font-semibold">Duration:</span>{" "}
                      {report.duration || "Not specified"}
                    </p>
                    <p>
                      <span className="font-semibold">Severity:</span>{" "}
                      {report.severity || "Not specified"}
                    </p>
                  </div>
                ),
              },
            ].map((section, idx) => (
              <section
                key={idx}
                className="bg-white/60 p-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300"
              >
                <h3 className="font-bold text-blue-900 text-base mb-1">
                  {section.title}
                </h3>
                {section.content}
              </section>
            ))}

            <div className="pt-2 text-center">
              <Button
                onClick={handleDownload}
                className="bg-blue-600 text-white font-semibold px-5 py-2 rounded-xl hover:bg-blue-700 hover:scale-105 transition-all duration-300"
              >
                ⬇️ Download Report
              </Button>
            </div>
          </div>
        </DialogDescription>
      </DialogContent>
    </Dialog>
  )
}

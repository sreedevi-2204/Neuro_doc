'use client';

import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import ViewReportDialog from "./ViewReportDialog";
import ViewDietPlanDialog from "./ViewDietPlanDialog";
import { Button } from "@/components/ui/button";

export type doctorAgent = {
  id?: number;
  specialist: string;
  image?: string;
  description?: string;
};

export type SessionHistoryItem = {
  id: number;
  sessionId: string;
  notes: string;
  selectedDoctor?: doctorAgent;
  createdOn?: string;
  report?: {
    chiefComplaint?: string;
    summary?: string;
    symptoms?: string[];
    medicationsMentioned?: string[];
    recommendations?: string[];
    duration?: string;
    severity?: string;
    agent?: string;
    user?: string;
    dietPlan?: string;
  };
};

type Props = {
  historyList: SessionHistoryItem[];
};

export default function HistoryTable({ historyList }: Props) {
  const [showAll, setShowAll] = useState(false);

  if (!historyList || historyList.length === 0)
    return (
      <p className="text-center text-gray-500 py-10 text-sm italic">
        No consultation history yet.
      </p>
    );

  // Sort by most recent first
  const sortedHistory = [...historyList].sort(
    (a, b) =>
      new Date(b.createdOn || "").getTime() - new Date(a.createdOn || "").getTime()
  );

  // Show either first 5 or all
  const displayedHistory = showAll ? sortedHistory : sortedHistory.slice(0, 5);

  return (
    <div className="bg-gradient-to-b from-blue-50 to-blue-100 p-6 md:p-10 rounded-2xl shadow-md border border-blue-100">
      <Table>
        <TableCaption className="text-blue-700 font-medium">
          🩺 Previous Consultation Reports
        </TableCaption>

        <TableHeader>
          <TableRow className="bg-blue-100/70 text-blue-900">
            <TableHead className="font-semibold w-[60px] text-center">S.No</TableHead>
            <TableHead className="font-semibold">AI Medical Specialist</TableHead>
            <TableHead className="font-semibold">Description</TableHead>
            <TableHead className="font-semibold">Date</TableHead>
            <TableHead className="text-center font-semibold">Reports</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {displayedHistory.map((record, index) => (
            <TableRow
              key={record.id}
              className={`${
                index % 2 === 0 ? "bg-white" : "bg-blue-50/60"
              } hover:bg-blue-100/50 transition-colors`}
            >
              <TableCell className="text-center font-semibold text-blue-800">
                {index + 1}
              </TableCell>

              <TableCell className="font-medium text-blue-900">
                {record.selectedDoctor?.specialist || "N/A"}
              </TableCell>

              <TableCell className="text-gray-700">
                {record.notes || record.report?.chiefComplaint || "-"}
              </TableCell>

              <TableCell className="text-gray-600">
                {record.createdOn
                  ? new Date(record.createdOn).toLocaleDateString()
                  : "N/A"}
              </TableCell>

              <TableCell className="flex justify-end gap-3">
                <ViewReportDialog record={record} />

                {record.report?.dietPlan ? (
                  <ViewDietPlanDialog dietPlan={record.report.dietPlan} />
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    disabled
                    className="text-gray-400"
                  >
                    No Diet Plan
                  </Button>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* View All / Minimize Buttons */}
      {historyList.length > 5 && (
        <div className="mt-6 text-center">
          {!showAll ? (
            <Button
              onClick={() => setShowAll(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl shadow-md transition-all duration-300"
            >
              View All History
            </Button>
          ) : (
            <Button
              onClick={() => setShowAll(false)}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-xl shadow-md transition-all duration-300"
            >
              Minimize
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

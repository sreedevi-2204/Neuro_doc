'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import axios from 'axios';
import HistoryTable, { SessionHistoryItem } from '@/app/(routes)/dashboard/_components/HistoryTable';

export default function HistoryPage() {
  const [historyList, setHistoryList] = useState<SessionHistoryItem[]>([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    async function fetchHistory() {
      try {
        const result = await axios.get('/api/session-chat?sessionId=all');
        if (Array.isArray(result.data)) {
          setHistoryList(result.data);
        } else {
          setHistoryList([]);
        }
      } catch (err) {
        console.error('Error fetching history:', err);
        setHistoryList([]);
      }
    }
    fetchHistory();
  }, []);

  // Sort and optionally slice data
  const sortedHistory = [...historyList].sort(
    (a, b) =>
      new Date(b.createdOn || '').getTime() - new Date(a.createdOn || '').getTime()
  );
  const displayedHistory = showAll ? sortedHistory : sortedHistory.slice(0, 5);

  return (
    <div className="mt-10 bg-white text-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200">
      <h2 className="text-2xl font-bold mb-4 text-gray-900">Consultation History</h2>

      <HistoryTable historyList={displayedHistory} />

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

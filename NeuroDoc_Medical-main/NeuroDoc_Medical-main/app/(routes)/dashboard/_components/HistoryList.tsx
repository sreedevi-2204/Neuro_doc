'use client';

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import AddNewSessionDialog from './AddNewSessionDialog'
import axios from 'axios'
import HistoryTable, { SessionHistoryItem } from './HistoryTable'

function HistoryList() {
  const [historyList, setHistoryList] = useState<SessionHistoryItem[] | null>(null) // null = not loaded yet

  useEffect(() => {
    async function GetHistoryList() {
      try {
        const result = await axios.get('/api/session-chat?sessionId=all')
        console.log('Fetched History Array:', result.data)

        if (Array.isArray(result.data)) {
          setHistoryList(result.data)
        } else if (result.data) {
          setHistoryList([result.data as SessionHistoryItem])
        } else {
          setHistoryList([])
        }
      } catch (error) {
        console.error('Error fetching history list:', error)
        setHistoryList([])
      }
    }
    GetHistoryList()
  }, [])

  // **Show nothing while loading**
  if (historyList === null) return null

  return (
      <div className="mt-10 bg-white text-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200">
      {historyList.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-8 rounded-2xl border-2 border-dashed border-gray-700 bg-[#141414] hover:bg-[#1a1a1a] transition-all duration-300">
          <Image 
            src="/medical-assistance.png"
            alt="empty"
            width={160}
            height={160}
            className="opacity-80"
          />
          <h2 className="font-bold text-xl mt-3 text-white">No Recent Consultations</h2>
          <p className="text-gray-400 mt-1">It looks like you haven't consulted with any doctors yet.</p>
          <div className="mt-4">
            <AddNewSessionDialog />
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-md">

          <h2 className="text-black text-2xl font-semibold mb-4">Consultation History</h2>
          <HistoryTable historyList={historyList} />
        </div>
      )}
    </div>
  )
}

export default HistoryList

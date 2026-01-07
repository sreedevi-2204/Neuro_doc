import React from 'react';
import HistoryList from './_components/HistoryList';
import { Button } from '@/components/ui/button';
import DoctorAgentCard from './_components/DoctorAgentCard';
import DoctorsAgentList from './_components/DoctorsAgentList';
import AddNewSessionDialog from './_components/AddNewSessionDialog';

function Dashboard() {
  return (
    <div>
      <div className='flex justify-between items-center'>
          <h2 className="text-2xl font-bold text-black">My Dashboard</h2>
        <AddNewSessionDialog/>
      </div>
      <HistoryList/>
      <DoctorsAgentList/>

    </div>
  );
}

export default Dashboard;

import React from 'react'
// Assume Sidebar is a placeholder for future navigation
// import DashboardSidebar from './_components/DashboardSidebar' 
import AppHeader from './_components/AppHeader'

// Optional: global font (if not already in your root layout)
import { Poppins } from "next/font/google"
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
})

function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
    // Define the primary layout colors for light and dark modes
    const LIGHT_BG = "bg-gray-100/50 from-gray-50 to-white"
    const DARK_BG = "dark:bg-gray-950/70 dark:from-gray-900 dark:to-gray-950"
    const CONTENT_PADDING = "px-4 md:px-8 lg:px-12 py-6 md:py-8"
    // Adjust sidebar width if you introduce a <DashboardSidebar /> component

  return (
    <div className={`${poppins.className} min-h-screen flex flex-col ${LIGHT_BG} ${DARK_BG} bg-gradient-to-br`}>
      
      {/* Header: Sticky, taking full width */}
      <AppHeader />

      {/* Main Content Area */}
      <div className="flex flex-1 w-full max-w-7xl mx-auto">
          {/* Optional: Sidebar placeholder
          <aside className="hidden lg:block w-64 bg-white dark:bg-gray-800 p-4 shadow-xl">
              <DashboardSidebar /> 
          </aside>
          */}

        {/* Main Content Area - Full width within the max-w-7xl container */}
        <main className={`flex-1 w-full ${CONTENT_PADDING}`}>
          
          {/* Removed the nested white card wrapper to give child components (Dashboard.tsx)
              more control over their own structure and background. Children now render directly
              into this flex container, allowing for the grid layout defined in Dashboard.tsx to work well. */}
          {children}
          
        </main>
      </div>
      
      {/* Optional: Footer placeholder */}
    </div>
  )
}

export default DashboardLayout
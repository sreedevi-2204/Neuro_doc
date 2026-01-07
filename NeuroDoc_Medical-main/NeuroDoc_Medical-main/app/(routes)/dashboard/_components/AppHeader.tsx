"use client"

import React, { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { UserButton } from "@clerk/nextjs"
import { Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const menuOptions = [
  { id: 1, name: "Home", path: "/home" },
  { id: 2, name: "History", path: "/dashboard/history" },
  { id: 3, name: "Profile", path: "/profile" },
]

function AppHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState("Home")

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-blue-50 via-white to-blue-100 backdrop-blur-md border-b border-blue-200/50 shadow-[0_4px_10px_rgba(59,130,246,0.1)]">
      {/* Top glowing bar */}
      <div className="h-[3px] bg-gradient-to-r from-blue-400 via-sky-500 to-blue-600 animate-gradient-x" />

      <div className="flex items-center justify-between p-4 md:px-16 max-w-7xl mx-auto">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href="/home">
            <Image
              src="/logo.svg"
              alt="logo"
              width={40}
              height={40}
              className="cursor-pointer transition-transform duration-300 hover:scale-110 hover:drop-shadow-[0_0_10px_rgba(37,99,235,0.3)]"
            />
          </Link>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-10 items-center text-gray-700 font-medium">
          {menuOptions.map((option) => (
            <Link
              key={option.id}
              href={option.path}
              onClick={() => setActive(option.name)}
              className="relative group"
            >
              <span
                className={`cursor-pointer px-2 transition-colors ${
                  active === option.name ? "text-blue-700" : "hover:text-blue-700"
                }`}
              >
                {option.name}
              </span>

              {/* Blue pill underline animation */}
              {active === option.name && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute left-0 bottom-[-6px] h-[3px] w-full bg-blue-600 rounded-full"
                />
              )}
            </Link>
          ))}
        </nav>

        {/* Right section */}
        <div className="flex items-center gap-4">
          {/* Clerk User Profile */}
          <UserButton
            appearance={{
              elements: {
                avatarBox: "w-9 h-9 border border-blue-300 shadow-sm hover:shadow-md transition-all duration-300",
              },
            }}
          />

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-blue-700 hover:bg-blue-100 rounded-lg transition-all"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-white/90 backdrop-blur-lg border-t border-blue-100 shadow-md"
          >
            <div className="flex flex-col px-6 py-4 space-y-3 text-gray-800 font-medium">
              {menuOptions.map((option) => (
                <Link
                  key={option.id}
                  href={option.path}
                  onClick={() => {
                    setActive(option.name)
                    setMenuOpen(false)
                  }}
                  className={`py-2 rounded-md transition-all ${
                    active === option.name
                      ? "bg-blue-100 text-blue-700 font-semibold"
                      : "hover:bg-blue-50"
                  }`}
                >
                  {option.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default AppHeader

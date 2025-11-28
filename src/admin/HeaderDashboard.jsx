// components/HeaderDashboard.jsx
import React, { useState, useEffect } from 'react'
import { AiOutlineBell, AiOutlineUser, AiOutlineSun, AiOutlineMoon } from 'react-icons/ai'

export default function HeaderDashboard() {
  const [isDark, setIsDark] = useState(false)
  const [lang, setLang] = useState('fr')

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDark])

  return (
    <header className="w-full bg-white dark:bg-gray-900 shadow-md p-4 flex justify-between items-center">
      {/* Logo / titre */}
      <div className="text-2xl font-bold text-blue-900 dark:text-blue-400">
        Admin Dashboard
      </div>

      {/* Menu / actions */}
      <div className="flex items-center space-x-4">
        {/* Mode clair/sombre */}
        <button
          onClick={() => setIsDark(!isDark)}
          className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-700 transition"
        >
          {isDark ? <AiOutlineSun size={20} /> : <AiOutlineMoon size={20} />}
        </button>

        {/* Sélecteur de langue */}
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          className="px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:outline-none"
        >
          <option value="fr">FR</option>
          <option value="mg">MG</option>
        </select>

        {/* Notifications */}
        <button className="relative p-2 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-700 transition">
          <AiOutlineBell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-600 rounded-full" />
        </button>

        {/* Profil */}
        <div className="flex items-center space-x-2 cursor-pointer">
          <AiOutlineUser size={24} className="text-gray-800 dark:text-gray-200" />
          <span className="hidden md:block font-medium text-gray-800 dark:text-gray-200">
            Admin
          </span>
        </div>
      </div>
    </header>
  )
}

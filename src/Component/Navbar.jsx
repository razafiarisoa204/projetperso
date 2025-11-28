// Navbar.jsx
import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  AiOutlineHome,
  AiOutlineCustomerService,
  AiOutlineFlag,
  AiOutlineInfoCircle,
  AiOutlineMenu,
  AiOutlineClose,
  AiOutlineSun,
  AiOutlineMoon,
  AiOutlineLogin,
  AiOutlineUserAdd
} from 'react-icons/ai'

import { fr } from '../locales/fr'
import { mg } from '../locales/mg'

const translations = { fr, mg }

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)
  const [lang, setLang] = useState('fr')

  const t = translations[lang]
  const location = useLocation()

  useEffect(() => {
    isDark
      ? document.documentElement.classList.add('dark')
      : document.documentElement.classList.remove('dark')
  }, [isDark])

  const menuItems = [
    { key: 'home',     icon: <AiOutlineHome size={22} />,         path: '/' },
    { key: 'services', icon: <AiOutlineCustomerService size={22} />, path: '/services' },
    { key: 'goals',    icon: <AiOutlineFlag size={22} />,           path: '/objectifs' },
    { key: 'about',    icon: <AiOutlineInfoCircle size={22} />,     path: '/apropos' },
  ]

  return (
    <nav className="fixed top-0 left-0 w-full bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 shadow-lg z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-900 dark:text-blue-400">
          {t.appName}
        </Link>

        {/* ==================== DESKTOP ==================== */}
        <div className="hidden md:flex items-center space-x-8">

          {/* Menu principal */}
          <ul className="flex space-x-10 items-center font-medium list-none">
            {menuItems.map((item) => (
              <li key={item.key}>
                <Link
                  to={item.path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                    location.pathname === item.path
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 font-bold'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  {item.icon}
                  <span>{t.menu[item.key]}</span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Langue + Dark + Boutons avec routes */}
          <div className="flex items-center space-x-4">

            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className={`px-4 py-2.5 rounded-lg font-medium text-white outline-none cursor-pointer ${
                isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-blue-900 hover:bg-blue-800'
              } transition-colors`}
            >
              <option value="fr" className="bg-white text-gray-900">Français</option>
              <option value="mg" className="bg-white text-gray-900">Malagasy</option>
            </select>

            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-3 rounded-lg text-white ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-blue-900 hover:bg-blue-800'}`}
            >
              {isDark ? <AiOutlineSun size={24} /> : <AiOutlineMoon size={24} />}
            </button>

            {/* Bouton Connexion avec route */}
            <Link
              to="/login"
              className={`px-6 py-2.5 flex items-center gap-2 font-medium border rounded-lg transition-all ${
                location.pathname === '/login'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'border-gray-400 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <AiOutlineLogin size={20} />
              {t.actions.login}
            </Link>

            {/* Bouton Inscription avec route */}
            <Link
              to="/register"
              className={`px-7 py-2.5 flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all ${
                location.pathname === '/register' ? 'ring-4 ring-blue-400' : ''
              }`}
            >
              <AiOutlineUserAdd size={20} />
              {t.actions.register}
            </Link>
          </div>
        </div>

        {/* ==================== MOBILE ==================== */}
        <div className="md:hidden flex items-center space-x-3">

          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className={`px-3 py-2 text-sm rounded-lg font-medium text-white ${isDark ? 'bg-gray-800' : 'bg-blue-900'}`}
          >
            <option value="fr" className="bg-white text-gray-900">FR</option>
            <option value="mg" className="bg-white text-gray-900">MG</option>
          </select>

          <button
            onClick={() => setIsDark(!isDark)}
            className={`p-2.5 rounded-lg text-white ${isDark ? 'bg-gray-800' : 'bg-blue-900'}`}
          >
            {isDark ? <AiOutlineSun size={22} /> : <AiOutlineMoon size={22} />}
          </button>

          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-800 dark:text-gray-200">
            {isOpen ? <AiOutlineClose size={30} /> : <AiOutlineMenu size={30} />}
          </button>
        </div>
      </div>

      {/* ==================== MENU MOBILE ==================== */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-300 dark:border-gray-700">
          <ul className="flex flex-col px-6 py-6 text-lg font-medium space-y-4 list-none">

            {menuItems.map((item) => (
              <li key={item.key}>
                <Link
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                    location.pathname === item.path
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 font-bold'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  {item.icon}
                  <span>{t.menu[item.key]}</span>
                </Link>
              </li>
            ))}

            {/* Boutons Connexion & Inscription dans le menu mobile */}
            <li>
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  location.pathname === '/login'
                    ? 'bg-blue-600 text-white'
                    : 'border border-gray-400 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <AiOutlineLogin size={22} />
                {t.actions.login}
              </Link>
            </li>

            <li>
              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all"
              >
                <AiOutlineUserAdd size={22} />
                {t.actions.register}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}

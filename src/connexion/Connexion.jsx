import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AiOutlineMail, AiOutlineLock, AiOutlineEye, AiOutlineEyeInvisible, AiOutlineArrowLeft } from 'react-icons/ai'

export default function Connexion() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Connexion →', { email, password })
  }

  return (
    <div className="fixed inset-0 min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 
                    dark:from-gray-900 dark:via-gray-800 dark:to-indigo-900/50 
                    flex items-center justify-center px-4">

      <div className="w-full max-w-md px-4">
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 md:p-12 
                        border border-gray-200 dark:border-gray-700 relative">

          {/* Bouton retour à l'accueil */}
          <button
            onClick={() => navigate('/')}
            className="absolute top-4 left-4 p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
            title="Retour à l'accueil"
          >
            <AiOutlineArrowLeft size={22} className="text-gray-700 dark:text-gray-200" />
          </button>

          {/* Titre */}
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-3">
              Connexion
            </h1>
            <p className="text-base text-gray-600 dark:text-gray-400">
              Bienvenue sur ProjectManager
            </p>
          </div>

          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div className="relative w-full">
              <AiOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-base" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="votre@email.mg"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 
                           bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-base
                           focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none 
                           transition duration-300"
              />
            </div>

            {/* Mot de passe */}
            <div className="relative w-full">
              <AiOutlineLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-base" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-3 rounded-xl border border-gray-300 dark:border-gray-600 
                           bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-base
                           focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none 
                           transition duration-300"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              >
                {showPassword ? <AiOutlineEyeInvisible size={18} /> : <AiOutlineEye size={18} />}
              </button>
            </div>

            {/* Options */}
            <div className="flex flex-col sm:flex-row justify-between gap-3 text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500" />
                <span className="text-gray-700 dark:text-gray-300 font-medium">Rester connecté</span>
              </label>
              <Link to="/forgot-password" className="text-blue-600 hover:underline font-medium">
                Mot de passe oublié ?
              </Link>
            </div>

            {/* Bouton Connexion */}
            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-base 
                         rounded-xl shadow hover:shadow-lg transform hover:scale-105 
                         transition duration-300"
            >
              Se connecter
            </button>
          </form>

          {/* Lien inscription */}
          <p className="text-center mt-8 text-gray-600 dark:text-gray-400 text-sm">
            Pas encore de compte ?{' '}
            <Link to="/register" className="text-blue-600 dark:text-blue-400 font-bold hover:underline">
              S'inscrire gratuitement
            </Link>
          </p>

          {/* Signature */}
          <p className="text-center mt-10 text-xs text-gray-500 dark:text-gray-500 font-medium">
            Made with love in Madagascar
          </p>
        </div>
      </div>
    </div>
  )
}

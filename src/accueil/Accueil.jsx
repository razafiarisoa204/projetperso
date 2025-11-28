import React from 'react'
import {
  AiOutlineCheckCircle,
  AiOutlineTeam,
  AiOutlineRocket,
  AiOutlineFieldTime,
} from 'react-icons/ai'

export default function Accueil() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex-grow bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-20">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-20 py-16 text-center h-full flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">
            Bienvenue dans <span className="text-blue-600 dark:text-blue-400">ProjectManager</span>
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-gray-700 dark:text-gray-300 max-w-6xl mx-auto leading-relaxed mb-12">
            Gérez vos projets avec simplicité, efficacité et sérénité.<br />
            Organisez vos tâches, collaborez avec votre équipe et atteignez vos objectifs en toute tranquillité.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl rounded-xl shadow-xl transition transform hover:scale-105">
              Commencer un nouveau projet
            </button>
            <button className="px-10 py-5 bg-white dark:bg-gray-800 border-2 border-blue-600 text-blue-600 dark:text-blue-400 font-bold text-xl rounded-xl hover:bg-blue-50 dark:hover:bg-gray-700 transition">
              Voir mes projets
            </button>
          </div>
        </div>
      </section>

      {/* Section Avantages */}
      <section className="w-full max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-20 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          <div className="text-center group">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 dark:bg-blue-900 rounded-full mb-6 group-hover:scale-110 transition">
              <AiOutlineCheckCircle className="text-4xl text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">Tâches claires</h3>
            <p className="text-lg text-gray-600 dark:text-gray-400">Suivez chaque étape sans rien oublier</p>
          </div>

          <div className="text-center group">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900 rounded-full mb-6 group-hover:scale-110 transition">
              <AiOutlineTeam className="text-4xl text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">Travail d'équipe</h3>
            <p className="text-lg text-gray-600 dark:text-gray-400">Collaborez en temps réel</p>
          </div>

          <div className="text-center group">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-purple-100 dark:bg-purple-900 rounded-full mb-6 group-hover:scale-110 transition">
              <AiOutlineFieldTime className="text-4xl text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">Respect des délais</h3>
            <p className="text-lg text-gray-600 dark:text-gray-400">Visualisez vos deadlines facilement</p>
          </div>

          <div className="text-center group">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-orange-100 dark:bg-orange-900 rounded-full mb-6 group-hover:scale-110 transition">
              <AiOutlineRocket className="text-4xl text-orange-600 dark:text-orange-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">Productivité boostée</h3>
            <p className="text-lg text-gray-600 dark:text-gray-400">Atteignez vos objectifs plus vite</p>
          </div>
        </div>
      </section>
    </div>
  )
}
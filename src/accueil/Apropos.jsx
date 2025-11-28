// pages/Apropos.jsx ou components/Apropos.jsx
import React from 'react'
import { 
  AiOutlineHeart, 
  AiOutlineTeam, 
  AiOutlineCode, 
  AiOutlineFlag,
  AiOutlineBulb,    // ← REMPLACEMENT : AiOutlineLightbulb → AiOutlineBulb (icône ampoule officielle)
  AiOutlineRocket 
} from 'react-icons/ai'

export default function Apropos() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-indigo-900/30 pt-20">

      {/* Hero Section */}
      <section className="text-center py-16 px-6">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white mb-8">
          À propos de <span className="text-blue-600 dark:text-blue-400">ProjectManager</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-5xl mx-auto leading-relaxed">
          Une application de gestion de projet <strong>créée à Madagascar</strong>, 
          <span className="block mt-4">par des Malgaches, pour le monde entier</span>
        </p>
      </section>

      {/* Notre histoire */}
      <section className="max-w-screen-xl mx-auto px-6 md:px-12 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-4">
              <AiOutlineHeart className="text-red-500 text-5xl" />
              Notre histoire
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
              ProjectManager est né d'un constat simple : 
              les outils de gestion de projet existants sont souvent trop compliqués, trop chers, ou pas adaptés aux réalités malgaches.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Nous avons décidé de créer un outil <strong>simple, puissant, beau et abordable</strong>, 
              qui fonctionne même avec une connexion lente, et qui parle malagasy.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-3xl p-10 shadow-2xl">
            <div className="text-center">
              <AiOutlineFlag className="text-9xl text-blue-600 dark:text-blue-400 mx-auto mb-6" />
              <p className="text-3xl font-bold text-gray-800 dark:text-white">
                Made in Madagascar
              </p>
              <p className="text-xl text-gray-600 dark:text-gray-400 mt-4">
                Avec fierté et amour
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Notre mission & vision */}
      <section className="bg-white dark:bg-gray-800/50 py-20">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16">
          
          <div className="text-center md:text-left">
            <div className="inline-flex p-6 bg-blue-100 dark:bg-blue-900 rounded-full mb-6">
              <AiOutlineBulb className="text-5xl text-blue-600 dark:text-blue-400" />  {/* ← Ici : l'icône corrigée */}
            </div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Notre Mission</h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Donner à <strong>toutes les équipes malgaches</strong> (entreprises, startups, freelances, associations, étudiants) 
              un outil professionnel de gestion de projet <strong>gratuit ou très abordable</strong>, 
              qui fonctionne partout et en malagasy.
            </p>
          </div>

          <div className="text-center md:text-left">
            <div className="inline-flex p-6 bg-purple-100 dark:bg-purple-900 rounded-full mb-6">
              <AiOutlineRocket className="text-5xl text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Notre Vision</h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Devenir <strong>l'outil de gestion de projet n°1 à Madagascar</strong> et dans la région océan Indien, 
              puis exporter notre solution dans le monde entier.
            </p>
          </div>
        </div>
      </section>

      {/* Notre équipe */}
      <section className="max-w-screen-xl mx-auto px-6 md:px-12 py-20 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-12 flex items-center justify-center gap-4">
          <AiOutlineTeam className="text-5xl text-green-600 dark:text-green-400" />
          Une équipe passionnée
        </h2>
        <p className="text-xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
          Des développeurs, designers et chefs de projet malgaches qui croient que 
          <strong> la technologie peut changer la vie</strong> et booster l'économie de notre pays.
        </p>
        <div className="mt-12 flex justify-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-6 rounded-2xl shadow-2xl">
            <AiOutlineCode className="text-6xl mx-auto mb-4" />
            <p className="text-2xl font-bold">100% développé à Madagascar</p>
          </div>
        </div>
      </section>

      {/* Appel à l'action final */}
      <section className="bg-blue-600 dark:bg-blue-800 py-20 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Rejoignez l'aventure ProjectManager
          </h2>
          <p className="text-2xl text-blue-100 mb-10">
            Ensemble, construisons l'avenir de la gestion de projet à Madagascar
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="px-12 py-5 bg-white text-blue-600 font-bold text-xl rounded-xl hover:bg-gray-100 transition transform hover:scale-105">
              Commencer gratuitement
            </button>
            <button className="px-12 py-5 border-4 border-white text-white font-bold text-xl rounded-xl hover:bg-white/10 transition">
              Nous contacter
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
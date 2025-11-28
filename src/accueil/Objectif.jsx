import React from 'react'
import { 
  AiOutlineAim,           // Cible
  AiOutlineEye, 
  AiOutlineRocket, 
  AiOutlineTeam, 
  AiOutlineTrophy,
  AiOutlineHeart,
  AiOutlineGlobal,
  AiOutlineCheckCircle
} from 'react-icons/ai'

export default function Objectif() {
  const objectifs = [
    {
      icon: <AiOutlineAim size={50} />,
      title: "Clarté et focus",
      description: "Aider chaque équipe à savoir exactement quoi faire, quand et pourquoi.",
      color: "text-blue-600 dark:text-blue-400"
    },
    {
      icon: <AiOutlineEye size={50} />,
      title: "Visibilité totale",
      description: "Donner une vue claire sur l’avancement de tous les projets en temps réel.",
      color: "text-purple-600 dark:text-purple-400"
    },
    {
      icon: <AiOutlineRocket size={50} />,
      title: "Productivité maximale",
      description: "Éliminer les pertes de temps et accélérer les résultats.",
      color: "text-green-600 dark:text-green-400"
    },
    {
      icon: <AiOutlineTeam size={50} />,
      title: "Collaboration fluide",
      description: "Favoriser le travail d’équipe et la communication.",
      color: "text-orange-600 dark:text-orange-400"
    },
    {
      icon: <AiOutlineTrophy size={50} />,
      title: "Réussite des projets",
      description: "Livrer dans les délais, dans le budget, avec satisfaction.",
      color: "text-yellow-600 dark:text-yellow-400"
    },
    {
      icon: <AiOutlineHeart size={50} />,
      title: "Sérénité au travail",
      description: "Réduire le stress et rendre la gestion de projet agréable.",
      color: "text-pink-600 dark:text-pink-400"
    },
    {
      icon: <AiOutlineGlobal size={50} />,
      title: "Accessibilité partout",
      description: "Pour tous : entreprises, freelances, associations, étudiants.",
      color: "text-indigo-600 dark:text-indigo-400"
    },
    {
      icon: <AiOutlineCheckCircle size={50} />,
      title: "Fiabilité absolue",
      description: "Plateforme stable, sécurisée et toujours disponible.",
      color: "text-teal-600 dark:text-teal-400"
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900/20 pt-20">

      {/* Titre principal */}
      <section className="text-center py-16 px-6">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white mb-6">
          Nos <span className="text-blue-600 dark:text-blue-400">Objectifs</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-5xl mx-auto leading-relaxed">
          Chez <strong>ProjectManager</strong>, nous avons une mission claire : 
          transformer la façon dont les équipes malgaches et du monde entier gèrent leurs projets.
        </p>
      </section>

      {/* Grille des objectifs */}
      <section className="max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-20 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {objectifs.map((obj, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-gray-800/90 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 p-8 text-center border border-gray-200 dark:border-gray-700 hover:border-transparent hover:-translate-y-3"
            >
              <div className={`inline-flex p-6 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-900 mb-6 shadow-inner group-hover:scale-110 transition`}>
                <div className={obj.color}>
                  {obj.icon}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {obj.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {obj.description}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}
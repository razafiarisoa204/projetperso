
import React from 'react'
import {
  AiOutlineProject,
  AiOutlineCheckSquare,
  AiOutlineTeam,
  AiOutlineCalendar,
  AiOutlineBarChart,
  AiOutlineFileText,
  AiOutlineCloudSync,
  AiOutlineBell,
  AiOutlineLock,
  AiOutlineMobile,
} from 'react-icons/ai'

export default function Service() {
  const services = [
    {
      icon: <AiOutlineProject size={48} />,
      title: "Gestion de projets",
      description: "Créez, organisez et suivez tous vos projets en un seul endroit avec des vues Kanban, liste ou calendrier.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <AiOutlineCheckSquare size={48} />,
      title: "Tâches & sous-tâches",
      description: "Décomposez vos projets en tâches simples, assignez-les, définissez des priorités et deadlines.",
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: <AiOutlineTeam size={48} />,
      title: "Collaboration d'équipe",
      description: "Invitez vos collègues, commentez, mentionnez (@) et travaillez ensemble en temps réel.",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: <AiOutlineCalendar size={48} />,
      title: "Planning & calendrier",
      description: "Visualisez vos deadlines et événements dans un calendrier clair et synchronisé.",
      color: "from-orange-500 to-red-600"
    },
    {
      icon: <AiOutlineBarChart size={48} />,
      title: "Rapports & statistiques",
      description: "Suivez l'avancement, la productivité et les performances de vos projets avec des graphiques détaillés.",
      color: "from-indigo-500 to-blue-700"
    },
    {
      icon: <AiOutlineFileText size={48} />,
      title: "Documents & fichiers",
      description: "Joignez des fichiers, images, PDF directement à vos tâches et projets.",
      color: "from-teal-500 to-cyan-600"
    },
    {
      icon: <AiOutlineCloudSync size={48} />,
      title: "Synchronisation cloud",
      description: "Accédez à vos projets partout : ordinateur, tablette, smartphone. Tout est synchronisé instantanément.",
      color: "from-pink-500 to-rose-600"
    },
    {
      icon: <AiOutlineBell size={48} />,
      title: "Notifications intelligentes",
      description: "Soyez alerté des nouvelles tâches, commentaires, délais approchants par email ou dans l'app.",
      color: "from-yellow-500 to-amber-600"
    },
    {
      icon: <AiOutlineLock size={48} />,
      title: "Sécurité renforcée",
      description: "Vos données sont chiffrées et protégées. Accès sécurisé avec authentification à deux facteurs.",
      color: "from-gray-600 to-gray-800"
    },
    {
      icon: <AiOutlineMobile size={48} />,
      title: "Application mobile",
      description: "Gérez vos projets en déplacement avec nos apps iOS et Android fluides et intuitives.",
      color: "from-sky-500 to-cyan-600"
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 pt-20">
      {/* En-tête */}
      <section className="text-center py-16 px-6">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
          Tous nos <span className="text-blue-600 dark:text-blue-400">Services</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
          Tout ce dont vous avez besoin pour gérer vos projets comme un pro, réuni dans une seule plateforme puissante et intuitive.
        </p>
      </section>

      {/* Grille des services */}
      <section className="max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-20 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400"
            >
              <div className={`inline-flex p-5 rounded-2xl bg-gradient-to-br ${service.color} text-white mb-6 shadow-lg`}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {service.description}
              </p>
              <div className="mt-6 text-blue-600 dark:text-blue-400 font-semibold group-hover:translate-x-2 transition">
                En savoir plus →
              </div>
            </div>
          ))}
        </div>
      </section>

    
    </div>
  )
}
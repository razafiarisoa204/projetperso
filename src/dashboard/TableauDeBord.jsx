import { Link } from 'react-router-dom';

const TableauDeBord = () => {
  const stats = [
    { name: 'Employés actifs', value: '24', change: '+12%', changeType: 'increase' },
    { name: 'Départements', value: '5', change: '+1', changeType: 'increase' },
    { name: 'Nouveaux ce mois-ci', value: '3', change: '+2', changeType: 'increase' },
  ];

  const recentHires = [
    { name: 'Sophie Martin', title: 'Développeuse Full Stack', department: 'IT', date: '15 Nov 2025' },
    { name: 'Thomas Bernard', title: 'Chef de Projet', department: 'Marketing', date: '10 Nov 2025' },
    { name: 'Léa Petit', title: 'Comptable', department: 'Comptabilité', date: '5 Nov 2025' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* En-tête */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">Tableau de bord</h1>
        </div>
      </div>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Cartes de statistiques */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-8">
          {stats.map((stat) => (
            <div key={stat.name} className="bg-white overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <dt className="text-sm font-medium text-gray-500 truncate">{stat.name}</dt>
                <dd className="mt-1 text-3xl font-semibold text-gray-900">
                  {stat.value}
                  <span className={`ml-2 text-sm font-medium ${
                    stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change}
                  </span>
                </dd>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Section des actions rapides */}
          <div className="lg:col-span-2">
            <div className="bg-white shadow rounded-lg overflow-hidden">
              <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                <h2 className="text-lg font-medium text-gray-900">Actions rapides</h2>
              </div>
              <div className="p-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Link
                  to="/employes/ajouter"
                  className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
                >
                  <svg className="h-12 w-12 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  <span className="mt-2 text-sm font-medium text-gray-900">Nouvel employé</span>
                </Link>
                <Link
                  to="/employes"
                  className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors"
                >
                  <svg className="h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                  <span className="mt-2 text-sm font-medium text-gray-900">Voir les employés</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Dernières embauches */}
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Dernières embauches</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {recentHires.map((person) => (
                <div key={person.name} className="px-4 py-4 sm:px-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-blue-600 font-medium">
                        {person.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{person.name}</div>
                      <div className="text-sm text-gray-500">{person.title}</div>
                    </div>
                    <div className="ml-auto text-sm text-gray-500">
                      {person.date}
                    </div>
                  </div>
                </div>
              ))}
              <div className="px-4 py-4 sm:px-6 text-center">
                <Link to="/employes" className="text-sm font-medium text-blue-600 hover:text-blue-500">
                  Voir tout le personnel
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Section des annonces */}
        <div className="mt-8 bg-white shadow rounded-lg overflow-hidden">
          <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Annonces</h2>
          </div>
          <div className="p-6">
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-blue-700">
                    La réunion d'équipe est prévue pour demain à 10h en salle de conférence A.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TableauDeBord;
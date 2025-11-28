// components/Footer.jsx
import React from 'react'
import { 
  AiOutlineFacebook, 
  AiOutlineInstagram, 
  AiOutlineLinkedin, 
  AiOutlineMail,
  AiOutlinePhone,
  AiOutlineHeart,
  AiOutlineFlag,
  AiOutlineEnvironment   // ← Icône pin qui existe vraiment
} from 'react-icons/ai'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 pt-16 pb-8">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-20">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Colonne 1 */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-blue-500">ProjectManager</span>
            </h3>
            <p className="text-gray-400 leading-relaxed">
              L’outil de gestion de projet <strong>créé à Madagascar</strong>,<br />
              simple, puissant et accessible à tous.
            </p>
            <div className="flex items-center gap-2 mt-6 text-pink-500">
              <AiOutlineHeart className="text-xl" />
              <span className="text-sm">Fait avec amour à Madagascar</span>
            </div>
          </div>

          {/* Colonne 2 */}
          <div>
            <h4 className="text-xl font-semibold text-white mb-6">Liens rapides</h4>
            <ul className="space-y-4">
              <li><a href="/" className="hover:text-blue-400 transition">Accueil</a></li>
              <li><a href="/services" className="hover:text-blue-400 transition">Services</a></li>
              <li><a href="/objectifs" className="hover:text-blue-400 transition">Objectifs</a></li>
              <li><a href="/apropos" className="hover:text-blue-400 transition">À propos</a></li>
            </ul>
          </div>

          {/* Colonne 3 – Contact (icône corrigée ici) */}
          <div>
            <h4 className="text-xl font-semibold text-white mb-6">Contactez-nous</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center gap-3">
                <AiOutlineMail className="text-blue-500" />
                <span>contact@projectmanager.mg</span>
              </li>
              <li className="flex items-center gap-3">
                <AiOutlinePhone className="text-green-500" />
                <span>+261 34 12 345 67</span>
              </li>
              <li className="flex items-center gap-3">
                <AiOutlineEnvironment className="text-red-500 text-xl" />   {/* ← CORRIGÉ */}
                <span>Antananarivo, Madagascar</span>
              </li>
            </ul>
          </div>

          {/* Colonne 4 */}
          <div>
            <h4 className="text-xl font-semibold text-white mb-6">Suivez-nous</h4>
            <div className="flex gap-6 text-3xl">
              <a href="#" className="hover:text-blue-600 transition transform hover:scale-110"><AiOutlineFacebook /></a>
              <a href="#" className="hover:text-pink-500 transition transform hover:scale-110"><AiOutlineInstagram /></a>
              <a href="#" className="hover:text-blue-400 transition transform hover:scale-110"><AiOutlineLinkedin /></a>
            </div>
            <div className="mt-8 bg-gradient-to-r from-red-600 to-green-600 text-white p-4 rounded-xl text-center font-bold flex items-center justify-center gap-3">
              <AiOutlineFlag />
              <span>Made in Madagascar</span>
              <AiOutlineFlag />
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 mt-8 text-center">
          <p className="text-gray-500 text-sm">
            © {currentYear} <span className="text-blue-400 font-semibold">ProjectManager</span>. 
            Tous droits réservés. | Développé avec passion à Madagascar
          </p>
        </div>
      </div>
    </footer>
  )
}
import React, { useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AiOutlineUser, AiOutlineMail, AiOutlineLock, AiOutlinePhone, AiOutlineHome, AiOutlineIdcard, AiOutlineCamera } from 'react-icons/ai'

export default function Inscription() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)

  const [formData, setFormData] = useState({
    nom: '', prenom: '', cin: '', pseudo: '', telephone: '', adresse: '',
    email: '', password: '', confirmPassword: '', photo: null, photoPreview: ''
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value, files } = e.target
    if (name === 'photo' && files && files[0]) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photo: files[0], photoPreview: reader.result }))
      }
      reader.readAsDataURL(files[0])
    } else {
      setFormData(prev => ({ ...prev, [name]: value }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.nom.trim()) newErrors.nom = 'Le nom est requis'
    if (!formData.prenom.trim()) newErrors.prenom = 'Le prénom est requis'
    if (!formData.cin.trim()) newErrors.cin = 'Le CIN est requis'
    else if (!/^[A-Za-z0-9]{8,}$/.test(formData.cin)) newErrors.cin = 'CIN invalide'
    if (!formData.pseudo.trim()) newErrors.pseudo = 'Le pseudo est requis'
    if (!formData.telephone.trim()) newErrors.telephone = 'Téléphone requis'
    else if (!/^[0-9]{10,15}$/.test(formData.telephone)) newErrors.telephone = 'Numéro invalide'
    if (!formData.adresse.trim()) newErrors.adresse = "L'adresse est requise"
    if (!formData.email) newErrors.email = "L'email est requis"
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email invalide"
    if (!formData.password) newErrors.password = 'Mot de passe requis'
    else if (formData.password.length < 6) newErrors.password = 'Minimum 6 caractères'
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Les mots de passe ne correspondent pas'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      console.log('Inscription réussie !', formData)
      navigate('/login')
    }
  }

  return (
    <div className="fixed inset-0 min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 
                    dark:from-gray-900 dark:via-gray-800 dark:to-indigo-900/50 
                    flex items-center justify-center px-4 py-12 overflow-y-auto">

      <div className="w-full max-w-4xl">
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 md:p-10 border border-gray-200 dark:border-gray-700">

          {/* Titre */}
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-3">
              Créer un compte
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Rejoignez ProjectManager
            </p>
          </div>

          {/* Photo de profil */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-blue-600 shadow-lg bg-gray-100">
                {formData.photoPreview ? (
                  <img src={formData.photoPreview} alt="Aperçu" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <AiOutlineUser className="text-5xl text-gray-400" />
                  </div>
                )}
              </div>
              <label className="absolute bottom-0 right-0 bg-blue-600 text-white p-2.5 rounded-full cursor-pointer shadow-lg hover:bg-blue-700 transition">
                <AiOutlineCamera size={18} />
                <input type="file" name="photo" onChange={handleChange} accept="image/*" className="hidden" />
              </label>
            </div>
          </div>

          {/* Formulaire avec inputs réduits en largeur et hauteur */}
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">

            {[
              { name: 'prenom', icon: <AiOutlineUser size={18} />, placeholder: 'Prénom *' },
              { name: 'nom', icon: <AiOutlineUser size={18} />, placeholder: 'Nom *' },
              { name: 'cin', icon: <AiOutlineIdcard size={18} />, placeholder: 'Numéro CIN *' },
              { name: 'pseudo', icon: <AiOutlineUser size={18} />, placeholder: 'Pseudo *' },
              { name: 'telephone', icon: <AiOutlinePhone size={18} />, placeholder: 'Téléphone *' },
              { name: 'adresse', icon: <AiOutlineHome size={18} />, placeholder: 'Adresse *' },
              { name: 'email', icon: <AiOutlineMail size={18} />, placeholder: 'Email *' },
              { name: 'password', icon: <AiOutlineLock size={18} />, placeholder: 'Mot de passe *', type: 'password' },
              { name: 'confirmPassword', icon: <AiOutlineLock size={18} />, placeholder: 'Confirmer le mot de passe *', type: 'password' },
            ].map((field) => (
              <div key={field.name} className="relative w-4/5 md:w-4/5">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                  {field.icon}
                </div>

                <input
                  type={field.type || 'text'}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className={`w-full pl-10 pr-4 ${
                    ['nom','pseudo','adresse','password','confirmPassword','prenom','cin','telephone','email'].includes(field.name)
                      ? 'py-2.5 text-sm'
                      : 'py-3.5 text-base'
                  } rounded-xl border ${errors[field.name] ? 'border-red-500' : 'border-gray-300'} 
                     bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white 
                     focus:ring-3 focus:ring-blue-500 focus:border-blue-500 outline-none 
                     transition duration-200 shadow-sm`}
                />

                {errors[field.name] && (
                  <p className="mt-1.5 text-sm text-red-600">{errors[field.name]}</p>
                )}
              </div>
            ))}

            {/* Bouton */}
            <div className="md:col-span-2 mt-6 w-4/5 md:w-4/5">
              <button
                type="submit"
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg rounded-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition duration-300"
              >
                Créer mon compte
              </button>
            </div>
          </form>

          <p className="text-center mt-8 text-gray-600 dark:text-gray-400">
            Déjà un compte ?{' '}
            <Link to="/login" className="text-blue-600 dark:text-blue-400 font-bold hover:underline">
              Se connecter
            </Link>
          </p>

          <p className="text-center mt-10 text-sm text-gray-500 dark:text-gray-500">
            Made with love in Madagascar
          </p>
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { api } from '../services/api'

export default function LoginPage({ onSuccess, onCancel }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [totpCode, setTotpCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()

    if (!username.trim() || !password.trim() || !totpCode.trim()) {
      setError('Veuillez remplir tous les champs')
      return
    }

    if (totpCode.length !== 6 || !/^\d+$/.test(totpCode)) {
      setError('Le code TOTP doit être 6 chiffres')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await api.authenticateUser(username, password, totpCode)

      if (response.status === 'ok') {
        onSuccess(username)
      } else if (response.status === 'expired') {
        setError(
          'Vos identifiants ont expiré. Veuillez renouveler votre mot de passe et votre 2FA.'
        )
        // Dans une version complète, rediriger vers la page de renouvellement
      } else {
        setError(response.message || 'Authentification échouée')
      }
    } catch (err) {
      setError(`Erreur d'authentification: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Se Connecter
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nom d'utilisateur
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="ex: michel.ranu"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              disabled={loading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mot de passe
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Entrez votre mot de passe"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              disabled={loading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Code TOTP (6 chiffres)
            </label>
            <input
              type="text"
              value={totpCode}
              onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="000000"
              maxLength="6"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-center text-2xl tracking-widest"
              disabled={loading}
            />
            <p className="text-xs text-gray-500 mt-1">
              Code de votre application authenticateur
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 mt-6"
          >
            {loading ? 'Connexion...' : 'Se Connecter'}
          </button>
        </form>

        <button
          onClick={onCancel}
          className="w-full mt-4 text-gray-600 hover:text-gray-900 text-sm font-medium"
        >
          ← Retour à l'accueil
        </button>
      </div>
    </div>
  )
}

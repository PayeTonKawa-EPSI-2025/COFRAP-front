import { useState } from 'react'
import { api } from '../services/api'

export default function SetupPage({ onComplete, onCancel }) {
  const [step, setStep] = useState(1)
  const [username, setUsername] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [passwordQR, setPasswordQR] = useState(null)
  const [passwordText, setPasswordText] = useState('')
  const [totpQR, setTotpQR] = useState(null)
  const [totpSecret, setTotpSecret] = useState('')

  const handleGeneratePassword = async () => {
    if (!username.trim()) {
      setError('Veuillez entrer un nom d\'utilisateur')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await api.generatePassword(username)
      if (response.status === 'ok') {
        setPasswordQR(response.qrcode_base64)
        // Afficher le mot de passe s'il est dans la réponse
        if (response.password) {
          setPasswordText(response.password)
        } else {
          setPasswordText('Scanner le code QR pour voir le mot de passe')
        }
        setError('')
      } else {
        setError(response.message || 'Erreur lors de la génération du mot de passe')
      }
    } catch (err) {
      setError(`Erreur: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  const handleGenerate2FA = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await api.generate2FA(username)
      if (response.status === 'ok') {
        // Récupérer le secret s'il est dans la réponse
        if (response.secret) {
          setTotpSecret(response.secret)
        }
        setTotpQR(response.qrcode_base64)
        setStep(2)
        setError('')
      } else {
        setError(response.message || 'Erreur lors de la génération du 2FA')
      }
    } catch (err) {
      setError(`Erreur: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  const handleComplete = () => {
    onComplete(username)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        {/* Indicateur d'étape */}
        <div className="flex justify-between mb-8">
          <div className="flex-1">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                step >= 1
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-600'
              }`}
            >
              1
            </div>
            <p className="text-xs text-center mt-1 text-gray-600">Mot de passe</p>
          </div>
          <div className="flex-1 flex items-center">
            <div className={`flex-1 h-1 ${step >= 2 ? 'bg-indigo-600' : 'bg-gray-200'}`} />
          </div>
          <div className="flex-1">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                step >= 2
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-600'
              }`}
            >
              2
            </div>
            <p className="text-xs text-center mt-1 text-gray-600">2FA</p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-sm text-red-700">
            {error}
          </div>
        )}

        {step === 1 ? (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Générer le Mot de Passe
            </h2>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom d'utilisateur
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="ex: michel.ranu"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                disabled={passwordQR !== null}
              />
            </div>

            {!passwordQR ? (
              <button
                onClick={handleGeneratePassword}
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
              >
                {loading ? 'Génération...' : 'Générer le mot de passe'}
              </button>
            ) : (
              <div>
                <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-800 mb-3">
                    📱 Scannez ce code QR avec votre appareil
                  </p>
                  <div className="flex justify-center bg-white p-3 rounded">
                    <img
                      src={`data:image/png;base64,${passwordQR}`}
                      alt="QR Code Mot de passe"
                      className="w-48 h-48"
                    />
                  </div>
                </div>

                {passwordText && passwordText !== 'Scanner le code QR pour voir le mot de passe' && (
                  <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm text-green-800 mb-2 font-semibold">
                      🔐 Votre mot de passe:
                    </p>
                    <div className="bg-white p-3 rounded font-mono text-sm text-center break-all border border-green-300">
                      {passwordText}
                    </div>
                    <button
                      onClick={() => navigator.clipboard.writeText(passwordText)}
                      className="mt-2 w-full text-xs bg-green-100 hover:bg-green-200 text-green-800 py-1 px-2 rounded transition"
                    >
                      📋 Copier le mot de passe
                    </button>
                  </div>
                )}

                <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-xs text-yellow-800">
                    ⚠️ Le mot de passe n'apparaît qu'une seule fois. Conservez-le en lieu sûr.
                  </p>
                </div>

                <button
                  onClick={handleGenerate2FA}
                  disabled={loading}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                >
                  {loading ? 'Génération du 2FA...' : 'Suivant: Générer 2FA'}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Configurer l'Authentification 2FA
            </h2>

            <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800 mb-3">
                📱 Scannez ce code QR avec votre application authenticateur (Google Authenticator, Aegis, etc.)
              </p>
              {totpQR && (
                <div className="flex justify-center bg-white p-3 rounded">
                  <img
                    src={`data:image/png;base64,${totpQR}`}
                    alt="QR Code 2FA"
                    className="w-48 h-48"
                  />
                </div>
              )}
            </div>

            {totpSecret && (
              <div className="mb-4 p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <p className="text-sm text-purple-800 mb-2 font-semibold">
                  🔐 Votre clé secrète TOTP (Base32):
                </p>
                <div className="bg-white p-3 rounded font-mono text-sm text-center break-all border border-purple-300">
                  {totpSecret}
                </div>
                <button
                  onClick={() => navigator.clipboard.writeText(totpSecret)}
                  className="mt-2 w-full text-xs bg-purple-100 hover:bg-purple-200 text-purple-800 py-1 px-2 rounded transition"
                >
                  📋 Copier le secret
                </button>
              </div>
            )}

            <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-xs text-yellow-800">
                ⚠️ Conservez une sauvegarde du secret 2FA en lieu sûr.
              </p>
            </div>

            <button
              onClick={handleComplete}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 mb-3"
            >
              ✓ Configuration Terminée
            </button>

            <button
              onClick={() => setStep(1)}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-2 px-4 rounded-lg transition duration-200"
            >
              ← Retour
            </button>
          </div>
        )}

        <button
          onClick={onCancel}
          className="w-full mt-4 text-gray-600 hover:text-gray-900 text-sm font-medium"
        >
          Annuler
        </button>
      </div>
    </div>
  )
}

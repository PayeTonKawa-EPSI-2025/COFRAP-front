export default function HomePage({ onSetup, onLogin }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">COFRAP</h1>
          <p className="text-gray-600">
            Système de Gestion des Authentifications
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={onSetup}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200"
          >
            Créer des Identifiants
          </button>

          <button
            onClick={onLogin}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-3 px-4 rounded-lg transition duration-200"
          >
            Se Connecter
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            Système de gestion des authentifications sécurisé avec 2FA
          </p>
        </div>
      </div>
    </div>
  )
}

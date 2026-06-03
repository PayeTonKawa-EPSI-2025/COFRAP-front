export default function DashboardPage({ username, onLogout, onRenew }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl font-bold text-indigo-600">✓</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Bienvenue !
          </h2>
          <p className="text-gray-600">
            Vous êtes connecté en tant que
          </p>
          <p className="text-xl font-semibold text-indigo-600 mt-1">
            {username}
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-blue-800">
            🔒 Votre session est sécurisée avec l'authentification 2FA.
          </p>
        </div>

        <div className="space-y-3">
          <button
            onClick={onRenew}
            className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
          >
            🔄 Renouveler Identifiants
          </button>

          <button
            onClick={onLogout}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
          >
            Déconnexion
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            © COFRAP - Système de Gestion des Authentifications
          </p>
        </div>
      </div>
    </div>
  )
}

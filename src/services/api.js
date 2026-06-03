const API_BASE_URL = window.__APP_CONFIG__.API_URL

const API_ENDPOINTS = {
  generatePassword: `${API_BASE_URL}/function/password-generator`,
  generate2FA: `${API_BASE_URL}/function/generate-2fa`,
  authenticateUser: `${API_BASE_URL}/function/authenticate-user`,
}

async function call(endpoint, payload) {
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    return await response.json()
  } catch (error) {
    console.error('API Error:', error)
    throw error
  }
}

export const api = {
  generatePassword: (username) =>
    call(API_ENDPOINTS.generatePassword, { username }),

  generate2FA: (username) =>
    call(API_ENDPOINTS.generate2FA, { username }),

  authenticateUser: (username, password, totp_code) =>
    call(API_ENDPOINTS.authenticateUser, { username, password, totp_code }),
}

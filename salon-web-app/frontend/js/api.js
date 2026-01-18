// ============= API WRAPPER =============
// All API calls go through this file for centralized error handling and configuration

const API_BASE_URL = "http://localhost:5000"

/**
 * Main API call function
 * @param {string} endpoint - API endpoint (e.g., '/api/services')
 * @param {string} method - HTTP method (GET, POST, PUT, DELETE)
 * @param {object} data - Request body data
 * @returns {object} Response data or error object
 */
async function apiCall(endpoint, method = "GET", data = null) {
  try {
    const options = {
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include", // Include cookies for session
    }

    if (data && (method === "POST" || method === "PUT")) {
      options.body = JSON.stringify(data)
    }

    const response = await fetch(API_BASE_URL + endpoint, options)
    const responseData = await response.json()

    if (!response.ok) {
      return {
        error: responseData.error || "An error occurred",
        status: response.status,
      }
    }

    return responseData
  } catch (error) {
    console.error("[API Error]", error)
    return {
      error: "Network error. Please check your connection.",
    }
  }
}

/**
 * Check if user is authenticated
 * @returns {boolean} True if user is logged in
 */
async function checkAuthentication() {
  const result = await apiCall("/api/auth/check", "GET")
  return result.authenticated || false
}

/**
 * Logout current user
 */
async function logout() {
  return await apiCall("/api/auth/logout", "POST")
}

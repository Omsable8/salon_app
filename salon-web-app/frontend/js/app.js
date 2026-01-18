// ============= SHARED APP FUNCTIONS =============

// Declare variables before using them
const checkAuthentication = async () => {
  // Implementation of checkAuthentication
}

const apiCall = async (url, method) => {
  // Implementation of apiCall
}

const logout = async () => {
  // Implementation of logout
}

/**
 * Check authentication and update navigation UI accordingly
 */
async function checkAuthAndUpdateUI() {
  const isAuth = await checkAuthentication()
  const result = await apiCall("/api/auth/check", "GET")

  const profileLink = document.getElementById("profileLink")
  const loginLink = document.getElementById("loginLink")
  const logoutBtn = document.getElementById("logoutBtn")
  const dashboardSection = document.getElementById("dashboardSection")
  const loginPromptSection = document.getElementById("loginPromptSection")

  if (isAuth && result.user) {
    // User is logged in
    if (profileLink) profileLink.style.display = "block"
    if (loginLink) loginLink.style.display = "none"
    if (logoutBtn) {
      logoutBtn.style.display = "block"
      logoutBtn.addEventListener("click", handleLogout)
    }
    if (dashboardSection) dashboardSection.style.display = "block"
    if (loginPromptSection) loginPromptSection.style.display = "none"

    // Update dashboard with user name
    const userName = document.getElementById("userName")
    if (userName) {
      userName.textContent = result.user.name
    }
  } else {
    // User is not logged in
    if (profileLink) profileLink.style.display = "none"
    if (loginLink) loginLink.style.display = "block"
    if (logoutBtn) logoutBtn.style.display = "none"
    if (dashboardSection) dashboardSection.style.display = "none"
    if (loginPromptSection) loginPromptSection.style.display = "block"
  }
}

/**
 * Handle logout
 */
async function handleLogout() {
  await logout()
  window.location.href = "index.html"
}

/**
 * Load featured services on home page
 */
async function loadFeaturedServices() {
  const result = await apiCall("/api/services", "GET")

  if (result.services) {
    const featuredContainer = document.getElementById("featuredServices")
    if (!featuredContainer) return

    // Show only first 6 services
    const featured = result.services.slice(0, 6)

    featuredContainer.innerHTML = ""
    featured.forEach((service) => {
      const card = document.createElement("div")
      card.className = "service-card"
      card.innerHTML = `
        <h3>${service.name}</h3>
        <p class="category">${service.category}</p>
        <p class="description">${service.description}</p>
        <p class="price">₹${service.price}</p>
        <p class="duration">${service.duration_minutes} minutes</p>
        <a href="services.html" class="btn-primary">View Service</a>
      `
      featuredContainer.appendChild(card)
    })
  }
}

/**
 * Load user's upcoming appointments for dashboard
 */
async function loadDashboardAppointments() {
  const isAuth = await checkAuthentication()
  if (!isAuth) return

  const result = await apiCall("/api/appointments", "GET")

  if (result.appointments) {
    const container = document.getElementById("upcomingAppointments")
    if (!container) return

    const now = new Date()
    const upcoming = result.appointments.filter((apt) => {
      const aptDate = new Date(apt.date)
      return aptDate >= now && apt.status !== "cancelled"
    })

    if (upcoming.length === 0) {
      container.innerHTML = "<p>No upcoming appointments</p>"
      return
    }

    container.innerHTML = ""
    upcoming.slice(0, 3).forEach((apt) => {
      const serviceName = apt.service ? apt.service.name : "Unknown Service"
      const card = document.createElement("div")
      card.className = "appointment-card"
      card.innerHTML = `
        <h4>${serviceName}</h4>
        <p><strong>Date:</strong> ${new Date(apt.date).toLocaleDateString()}</p>
        <p><strong>Time:</strong> ${apt.time}</p>
        <a href="profile.html" class="btn-secondary">View All</a>
      `
      container.appendChild(card)
    })
  }
}

/**
 * Format date to readable format
 */
function formatDate(dateString) {
  const options = { year: "numeric", month: "long", day: "numeric" }
  return new Date(dateString).toLocaleDateString("en-US", options)
}

/**
 * Format time to readable format
 */
function formatTime(timeString) {
  const [hours, minutes] = timeString.split(":")
  const hour = Number.parseInt(hours)
  const ampm = hour >= 12 ? "PM" : "AM"
  const displayHour = hour % 12 || 12
  return `${displayHour}:${minutes} ${ampm}`
}

/**
 * Show error message
 */
function showError(elementId, message) {
  const element = document.getElementById(elementId)
  if (element) {
    element.textContent = message
    element.style.display = "block"
  }
}

/**
 * Clear error message
 */
function clearError(elementId) {
  const element = document.getElementById(elementId)
  if (element) {
    element.textContent = ""
    element.style.display = "none"
  }
}

/**
 * Validate email format
 */
function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

/**
 * Validate phone format
 */
function isValidPhone(phone) {
  return phone.replace(/\D/g, "").length >= 10
}

// ============================================
// DATA STORAGE
// ============================================

// Destinations Data with Indian locations
const destinationsData = [
  {
    id: 1,
    name: "Taj Mahal, Agra",
    location: "Agra, Uttar Pradesh",
    image: "public/taj-mahal-agra-india-monument.jpg",
    description: "Experience the timeless beauty of one of the Seven Wonders of the World",
    price: 15000,
    duration: "2 Days",
    type: "cultural",
    season: "winter",
    budget: "budget",
  },
  {
    id: 2,
    name: "Kerala Backwaters",
    location: "Alleppey, Kerala",
    image: "public/kerala-backwaters-houseboat-india.jpg",
    description: "Cruise through serene backwaters on traditional houseboats",
    price: 42000,
    duration: "5 Days",
    type: "honeymoon",
    season: "all-year",
    budget: "moderate",
  },
  {
    id: 3,
    name: "Ladakh Adventure",
    location: "Leh, Ladakh",
    image: "public/ladakh-mountains-pangong-lake.jpg",
    description: "Explore the breathtaking landscapes of the Himalayas",
    price: 55000,
    duration: "7 Days",
    type: "adventure",
    season: "summer",
    budget: "moderate",
  },
  {
    id: 4,
    name: "Goa Beaches",
    location: "Goa",
    image: "public/goa-beach-sunset-india.jpg",
    description: "Relax on pristine beaches and enjoy vibrant nightlife",
    price: 28000,
    duration: "4 Days",
    type: "family",
    season: "winter",
    budget: "budget",
  },
  {
    id: 5,
    name: "Rajasthan Heritage",
    location: "Jaipur, Rajasthan",
    image: "public/jaipur-pink-city-palace-india.jpg",
    description: "Immerse yourself in royal palaces and desert culture",
    price: 38000,
    duration: "6 Days",
    type: "cultural",
    season: "winter",
    budget: "moderate",
  },
  {
    id: 6,
    name: "Manali Hills",
    location: "Manali, Himachal Pradesh",
    image: "public/manali-snow-mountains-himachal.jpg",
    description: "Adventure activities and stunning mountain views",
    price: 32000,
    duration: "5 Days",
    type: "adventure",
    season: "all-year",
    budget: "moderate",
  },
  {
    id: 7,
    name: "Udaipur Romance",
    location: "Udaipur, Rajasthan",
    image: "public/udaipur-lake-palace-india-romantic.jpg",
    description: "The most romantic city with beautiful lakes and palaces",
    price: 48000,
    duration: "4 Days",
    type: "honeymoon",
    season: "winter",
    budget: "moderate",
  },
  {
    id: 8,
    name: "Andaman Islands",
    location: "Port Blair, Andaman",
    image: "public/andaman-islands-beach-clear-water.jpg",
    description: "Pristine beaches and world-class scuba diving",
    price: 65000,
    duration: "6 Days",
    type: "honeymoon",
    season: "winter",
    budget: "luxury",
  },
  {
    id: 9,
    name: "Rishikesh Yoga Retreat",
    location: "Rishikesh, Uttarakhand",
    image: "public/rishikesh-ganga-river-yoga.jpg",
    description: "Spiritual journey with yoga, meditation, and rafting",
    price: 22000,
    duration: "3 Days",
    type: "adventure",
    season: "all-year",
    budget: "budget",
  },
  {
    id: 10,
    name: "Munnar Tea Gardens",
    location: "Munnar, Kerala",
    image: "public/munnar-tea-gardens-kerala-green.jpg",
    description: "Lush tea plantations and cool mountain air",
    price: 26000,
    duration: "3 Days",
    type: "family",
    season: "all-year",
    budget: "budget",
  },
  {
    id: 11,
    name: "Varanasi Spiritual Tour",
    location: "Varanasi, Uttar Pradesh",
    image: "public/varanasi-ganga-ghats-india.jpg",
    description: "Ancient city on the Ganges with spiritual experiences",
    price: 18000,
    duration: "2 Days",
    type: "cultural",
    season: "winter",
    budget: "budget",
  },
  {
    id: 12,
    name: "Darjeeling Hills",
    location: "Darjeeling, West Bengal",
    image: "public/darjeeling-toy-train-tea-gardens.jpg",
    description: "Toy train rides and stunning Himalayan views",
    price: 34000,
    duration: "4 Days",
    type: "family",
    season: "summer",
    budget: "moderate",
  },
]

// Packages Data
const packagesData = [
  {
    id: 101,
    name: "Golden Triangle Special",
    location: "Delhi-Agra-Jaipur",
    image: "public/delhi-agra-jaipur-golden-triangle.jpg",
    description: "Explore India's most iconic cities in one amazing trip",
    price: 45000,
    duration: "7 Days",
    type: "cultural",
    season: "winter",
    budget: "moderate",
    includes: ["Hotels", "Breakfast", "Transport", "Guide"],
  },
  {
    id: 102,
    name: "South India Discovery",
    location: "Chennai-Madurai-Kochi-Bangalore",
    image: "public/south-india-temple-kerala.jpg",
    description: "Temples, backwaters, and cultural heritage",
    price: 58000,
    duration: "10 Days",
    type: "cultural",
    season: "all-year",
    budget: "moderate",
    includes: ["Hotels", "All Meals", "Transport", "Houseboat"],
  },
  {
    id: 103,
    name: "Himalayan Adventure",
    location: "Shimla-Manali-Dharamshala",
    image: "public/himalayas-adventure-trekking.jpg",
    description: "Mountain adventures with trekking and camping",
    price: 52000,
    duration: "8 Days",
    type: "adventure",
    season: "summer",
    budget: "moderate",
    includes: ["Hotels", "Breakfast", "Transport", "Adventure Activities"],
  },
  {
    id: 104,
    name: "Beach Paradise Package",
    location: "Goa-Gokarna-Pondicherry",
    image: "public/goa-beach-paradise-india.jpg",
    description: "Sun, sand, and sea at India's best beaches",
    price: 38000,
    duration: "6 Days",
    type: "family",
    season: "winter",
    budget: "moderate",
    includes: ["Beach Resorts", "Breakfast", "Water Sports", "Transport"],
  },
  {
    id: 105,
    name: "Royal Rajasthan Tour",
    location: "Jaipur-Udaipur-Jodhpur-Jaisalmer",
    image: "public/rajasthan-royal-palace-desert.jpg",
    description: "Experience royal heritage and desert safaris",
    price: 72000,
    duration: "9 Days",
    type: "cultural",
    season: "winter",
    budget: "luxury",
    includes: ["Heritage Hotels", "All Meals", "Transport", "Desert Safari"],
  },
  {
    id: 106,
    name: "Honeymoon Special",
    location: "Kashmir-Shimla-Manali",
    image: "public/kashmir-shimla-honeymoon-mountains.jpg",
    description: "Romantic getaway in the lap of Himalayas",
    price: 68000,
    duration: "7 Days",
    type: "honeymoon",
    season: "summer",
    budget: "luxury",
    includes: ["Luxury Hotels", "All Meals", "Private Transport", "Candlelight Dinner"],
  },
  {
    id: 107,
    name: "Wildlife Safari Package",
    location: "Ranthambore-Bandhavgarh-Kanha",
    image: "public/ranthambore-tiger-wildlife-safari.jpg",
    description: "Spot tigers and wildlife in natural habitats",
    price: 85000,
    duration: "8 Days",
    type: "adventure",
    season: "winter",
    budget: "luxury",
    includes: ["Luxury Camps", "All Meals", "Safari Jeeps", "Expert Guides"],
  },
  {
    id: 108,
    name: "Budget Backpacker Trail",
    location: "Rishikesh-Kasol-McLeod Ganj",
    image: "public/rishikesh-kasol-backpacker-trail.jpg",
    description: "Budget-friendly adventure through mountains",
    price: 24000,
    duration: "7 Days",
    type: "adventure",
    season: "all-year",
    budget: "budget",
    includes: ["Hostels", "Breakfast", "Bus Transport", "Trek Guide"],
  },
]

// FAQ Data
const faqData = [
  {
    question: "How do I book a tour package?",
    answer:
      "You can book a tour package by clicking on any destination or package card, then clicking the 'Book Now' button. You'll need to create an account or login first. Fill in your travel details and confirm your booking.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards, debit cards, net banking, UPI, and digital wallets. Payment can be made in full or through our easy installment plans.",
  },
  {
    question: "Can I cancel or modify my booking?",
    answer:
      "Yes, you can cancel or modify your booking up to 15 days before the departure date for a full refund. Cancellations between 7-15 days incur a 25% fee, and within 7 days incur a 50% fee.",
  },
  {
    question: "Are meals included in the packages?",
    answer:
      "Meal inclusions vary by package. Please check the package details - some include all meals, some only breakfast, and budget packages may not include meals. All inclusions are clearly listed on each package.",
  },
  {
    question: "Do you provide travel insurance?",
    answer:
      "Travel insurance is optional but highly recommended. We partner with leading insurance providers and can arrange comprehensive coverage for your trip at an additional cost.",
  },
  {
    question: "What documents do I need for domestic travel?",
    answer:
      "For domestic travel in India, you need a valid government-issued photo ID (Aadhar Card, PAN Card, Voter ID, or Passport). Some destinations may require additional permits which we'll help you arrange.",
  },
  {
    question: "Are your tours customizable?",
    answer:
      "While we offer fixed packages, we also provide fully customizable tours. Contact our travel experts to create a personalized itinerary based on your preferences and budget.",
  },
  {
    question: "What if I have special dietary requirements?",
    answer:
      "Please inform us of any dietary restrictions or allergies when booking. We'll make arrangements with hotels and restaurants to accommodate your needs including vegetarian, vegan, Jain, or allergen-free options.",
  },
]

// Testimonials Data
const testimonialsData = [
  {
    name: "Priya Sharma",
    location: "Delhi",
    rating: 5,
    review:
      "Our Kerala backwaters trip was absolutely magical! The houseboat experience and the entire itinerary were perfectly planned. Highly recommend Technovanza Tourism!",
    image: "public/placeholder-user.jpg",
  },
  {
    name: "Rajesh Kumar",
    location: "Mumbai",
    rating: 5,
    review:
      "Ladakh adventure was a dream come true! Professional guides, comfortable accommodations, and breathtaking views. Worth every rupee!",
    image: "public/placeholder-user.jpg",
  },
  {
    name: "Anita & Vikram",
    location: "Bangalore",
    rating: 5,
    review:
      "Perfect honeymoon package! Udaipur was incredibly romantic. Thank you for making our special trip unforgettable.",
    image: "public/placeholder-user.jpg",
  },
  {
    name: "Arjun Patel",
    location: "Ahmedabad",
    rating: 4,
    review:
      "Great experience with the Golden Triangle tour. Everything was well organized, from hotels to transportation. Will definitely book again!",
    image: "public/placeholder-user.jpg",
  },
]

// ============================================
// THEME SYSTEM
// ============================================

class ThemeManager {
  constructor() {
    this.theme = localStorage.getItem("theme") || "dark"
    this.init()
  }

  init() {
    this.applyTheme()
    this.setupEventListeners()
  }

  applyTheme() {
    document.documentElement.setAttribute("data-theme", this.theme)
    const themeIcon = document.querySelector(".theme-icon")
    if (themeIcon) {
      themeIcon.textContent = this.theme === "dark" ? "🌙" : "☀️"
    }
    localStorage.setItem("theme", this.theme)
  }

  toggle() {
    this.theme = this.theme === "dark" ? "light" : "dark"
    this.applyTheme()
  }

  setupEventListeners() {
    const themeToggle = document.getElementById("themeToggle")
    if (themeToggle) {
      themeToggle.addEventListener("click", () => this.toggle())
    }
  }
}

// ============================================
// AUTHENTICATION SYSTEM
// ============================================

class AuthSystem {
  constructor() {
    this.currentUser = this.getStoredUser()
  }

  init() {
    this.updateUI()
    this.setupEventListeners()
  }

  getStoredUser() {
    const user = localStorage.getItem("technovanzaUser")
    return user ? JSON.parse(user) : null
  }

  login(email, password) {
    // Input validation
    if (!this.validateEmail(email)) {
      this.showNotification("Invalid email format", "error")
      return false
    }

    const users = this.getUsers()
    const user = users.find((u) => u.email === email && u.password === password)

    if (user) {
      this.currentUser = { name: user.name, email: user.email, role: user.role || "user" }
      localStorage.setItem("technovanzaUser", JSON.stringify(this.currentUser))
      this.updateUI()
      this.closeModal("loginModal")
      this.showNotification("Welcome back!", "success")
      return true
    }

    this.showNotification("Invalid credentials", "error")
    return false
  }

  signup(name, email, password) {
    // Input validation
    if (!name || name.length < 3) {
      this.showNotification("Name must be at least 3 characters", "error")
      return false
    }

    if (!this.validateEmail(email)) {
      this.showNotification("Invalid email format", "error")
      return false
    }

    if (password.length < 6) {
      this.showNotification("Password must be at least 6 characters", "error")
      return false
    }

    const users = this.getUsers()

    if (users.find((u) => u.email === email)) {
      this.showNotification("Email already exists", "error")
      return false
    }

    // Sanitize inputs
    const sanitizedName = this.sanitizeInput(name)
    const sanitizedEmail = this.sanitizeInput(email)

    users.push({
      name: sanitizedName,
      email: sanitizedEmail,
      password: password,
      role: "user",
    })
    localStorage.setItem("technovanzaUsers", JSON.stringify(users))

    this.currentUser = { name: sanitizedName, email: sanitizedEmail, role: "user" }
    localStorage.setItem("technovanzaUser", JSON.stringify(this.currentUser))
    this.updateUI()
    this.closeModal("signupModal")
    this.showNotification("Account created successfully!", "success")
    return true
  }

  logout() {
    this.currentUser = null
    localStorage.removeItem("technovanzaUser")
    this.updateUI()
    this.showNotification("Logged out successfully", "success")
  }

  validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  sanitizeInput(input) {
    return input.replace(/[<>]/g, "")
  }

  getUsers() {
    const users = localStorage.getItem("technovanzaUsers")
    return users ? JSON.parse(users) : []
  }

  updateUI() {
    const loginBtn = document.getElementById("loginBtn")
    const signupBtn = document.getElementById("signupBtn")
    const userMenu = document.getElementById("userMenu")
    const userName = document.getElementById("userName")
    const adminBtn = document.getElementById("adminBtn")

    if (this.currentUser) {
      if (loginBtn) loginBtn.style.display = "none"
      if (signupBtn) signupBtn.style.display = "none"
      if (userMenu) userMenu.style.display = "flex"
      if (userName) userName.textContent = this.currentUser.name

      // Show admin button only for admin users
      if (adminBtn) {
        adminBtn.style.display = this.currentUser.role === "admin" ? "block" : "none"
      }
    } else {
      if (loginBtn) loginBtn.style.display = "block"
      if (signupBtn) signupBtn.style.display = "block"
      if (userMenu) userMenu.style.display = "none"
    }

    if (typeof wishlistManager !== "undefined" && wishlistManager) {
      wishlistManager.updateCount()
    }
  }

  setupEventListeners() {
    // Login form
    const loginForm = document.getElementById("loginForm")
    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault()
        const email = document.getElementById("loginEmail").value
        const password = document.getElementById("loginPassword").value
        this.login(email, password)
      })
    }

    // Signup form
    const signupForm = document.getElementById("signupForm")
    if (signupForm) {
      signupForm.addEventListener("submit", (e) => {
        e.preventDefault()
        const name = document.getElementById("signupName").value
        const email = document.getElementById("signupEmail").value
        const password = document.getElementById("signupPassword").value
        const confirmPassword = document.getElementById("signupConfirmPassword").value

        if (password !== confirmPassword) {
          this.showNotification("Passwords do not match", "error")
          return
        }

        this.signup(name, email, password)
      })
    }

    // Logout
    const logoutBtn = document.getElementById("logoutBtn")
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => this.logout())
    }
  }

  openModal(modalId) {
    const modal = document.getElementById(modalId)
    if (modal) modal.classList.add("active")
  }

  closeModal(modalId) {
    const modal = document.getElementById(modalId)
    if (modal) {
      modal.classList.remove("active")
      // Reset forms
      const forms = modal.querySelectorAll("form")
      forms.forEach((form) => form.reset())
    }
  }

  showNotification(message, type) {
    const notification = document.createElement("div")
    notification.className = `notification ${type}`
    notification.textContent = message
    notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 1rem 2rem;
            background: ${type === "success" ? "#27ae60" : "#e74c3c"};
            color: white;
            border-radius: 10px;
            z-index: 3000;
            animation: slideIn 0.3s ease;
            box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        `

    document.body.appendChild(notification)

    setTimeout(() => {
      notification.style.animation = "slideOut 0.3s ease"
      setTimeout(() => notification.remove(), 300)
    }, 3000)
  }
}

// ============================================
// DESTINATIONS & PACKAGES MANAGER
// ============================================

class DestinationsManager {
  constructor() {
    this.destinations = this.loadDestinations()
    this.packages = this.loadPackages()
    this.filteredDestinations = [...this.destinations]
    this.filteredPackages = [...this.packages]
    this.init()
  }

  loadDestinations() {
    const saved = localStorage.getItem("technovanzaDestinations")
    return saved ? JSON.parse(saved) : destinationsData
  }

  loadPackages() {
    const saved = localStorage.getItem("technovanzaPackages")
    return saved ? JSON.parse(saved) : packagesData
  }

  saveDestinations() {
    localStorage.setItem("technovanzaDestinations", JSON.stringify(this.destinations))
  }

  savePackages() {
    localStorage.setItem("technovanzaPackages", JSON.stringify(this.packages))
  }

  init() {
    this.renderDestinations()
    this.renderPackages()
    this.setupFilters()
  }

  renderDestinations() {
    const grid = document.getElementById("destinationsGrid")
    if (!grid) return

    grid.innerHTML = ""
    this.filteredDestinations.forEach((dest) => {
      const card = this.createDestinationCard(dest)
      grid.appendChild(card)
    })
  }

  createDestinationCard(dest) {
    const card = document.createElement("div")
    card.className = "destination-card"
    card.setAttribute("data-scroll", "")

    const isWishlisted = wishlistManager.isInWishlist(dest.id, "destination")

    card.innerHTML = `
            <img src="${dest.image}" alt="${dest.name}">
            <button class="wishlist-btn ${isWishlisted ? "active" : ""}" data-id="${dest.id}" data-type="destination">
                ${isWishlisted ? "❤️" : "🤍"}
            </button>
            <div class="destination-overlay">
                <h3>${dest.name}</h3>
                <p>${dest.description}</p>
                <div class="destination-meta">
                    <span class="meta-item">📍 ${dest.location}</span>
                    <span class="meta-item">⏱️ ${dest.duration}</span>
                    <span class="meta-item">💰 ₹${dest.price.toLocaleString()}</span>
                </div>
                <button class="btn-explore" data-id="${dest.id}">Explore Now</button>
            </div>
        `

    // Wishlist button
    const wishlistBtn = card.querySelector(".wishlist-btn")
    wishlistBtn.addEventListener("click", (e) => {
      e.stopPropagation()
      wishlistManager.toggle(dest.id, "destination", dest)
      wishlistBtn.classList.toggle("active")
      wishlistBtn.textContent = wishlistBtn.classList.contains("active") ? "❤️" : "🤍"
    })

    // Explore button
    const exploreBtn = card.querySelector(".btn-explore")
    exploreBtn.addEventListener("click", (e) => {
      e.stopPropagation()
      if (!authSystem.currentUser) {
        authSystem.showNotification("Please login to book", "error")
        authSystem.openModal("loginModal")
        return
      }
      bookingManager.openBookingModal(dest, "destination")
    })

    return card
  }

  renderPackages() {
    const grid = document.getElementById("packagesGrid")
    if (!grid) return

    grid.innerHTML = ""
    this.filteredPackages.forEach((pkg) => {
      const card = this.createPackageCard(pkg)
      grid.appendChild(card)
    })
  }

  createPackageCard(pkg) {
    const card = document.createElement("div")
    card.className = "package-card"
    card.setAttribute("data-scroll", "")

    const isWishlisted = wishlistManager.isInWishlist(pkg.id, "package")

    card.innerHTML = `
            <img src="${pkg.image}" alt="${pkg.name}">
            <button class="wishlist-btn ${isWishlisted ? "active" : ""}" data-id="${pkg.id}" data-type="package">
                ${isWishlisted ? "❤️" : "🤍"}
            </button>
            <div class="package-overlay">
                <h3>${pkg.name}</h3>
                <p>${pkg.description}</p>
                <div class="package-meta">
                    <span class="meta-item">📍 ${pkg.location}</span>
                    <span class="meta-item">⏱️ ${pkg.duration}</span>
                </div>
                <p class="package-price">₹${pkg.price.toLocaleString()}</p>
                <button class="btn-book" data-id="${pkg.id}">Book Now</button>
            </div>
        `

    // Wishlist button
    const wishlistBtn = card.querySelector(".wishlist-btn")
    wishlistBtn.addEventListener("click", (e) => {
      e.stopPropagation()
      wishlistManager.toggle(pkg.id, "package", pkg)
      wishlistBtn.classList.toggle("active")
      wishlistBtn.textContent = wishlistBtn.classList.contains("active") ? "❤️" : "🤍"
    })

    // Book button
    const bookBtn = card.querySelector(".btn-book")
    bookBtn.addEventListener("click", (e) => {
      e.stopPropagation()
      if (!authSystem.currentUser) {
        authSystem.showNotification("Please login to book", "error")
        authSystem.openModal("loginModal")
        return
      }
      bookingManager.openBookingModal(pkg, "package")
    })

    return card
  }

  setupFilters() {
    const searchInput = document.getElementById("searchInput")
    const budgetFilter = document.getElementById("budgetFilter")
    const durationFilter = document.getElementById("durationFilter")
    const typeFilter = document.getElementById("typeFilter")
    const seasonFilter = document.getElementById("seasonFilter")
    const clearBtn = document.getElementById("clearFilters")

    const applyFilters = () => {
      const searchTerm = searchInput?.value.toLowerCase() || ""
      const budget = budgetFilter?.value || ""
      const duration = durationFilter?.value || ""
      const type = typeFilter?.value || ""
      const season = seasonFilter?.value || ""

      this.filteredDestinations = this.destinations.filter((dest) => {
        const matchesSearch =
          dest.name.toLowerCase().includes(searchTerm) || dest.location.toLowerCase().includes(searchTerm)
        const matchesBudget = !budget || dest.budget === budget
        const matchesDuration = !duration || this.matchesDuration(dest.duration, duration)
        const matchesType = !type || dest.type === type
        const matchesSeason = !season || dest.season === season || dest.season === "all-year"

        return matchesSearch && matchesBudget && matchesDuration && matchesType && matchesSeason
      })

      this.filteredPackages = this.packages.filter((pkg) => {
        const matchesSearch =
          pkg.name.toLowerCase().includes(searchTerm) || pkg.location.toLowerCase().includes(searchTerm)
        const matchesBudget = !budget || pkg.budget === budget
        const matchesDuration = !duration || this.matchesDuration(pkg.duration, duration)
        const matchesType = !type || pkg.type === type
        const matchesSeason = !season || pkg.season === season || pkg.season === "all-year"

        return matchesSearch && matchesBudget && matchesDuration && matchesType && matchesSeason
      })

      this.renderDestinations()
      this.renderPackages()

      // Re-observe new elements
      document.querySelectorAll("[data-scroll]").forEach((el) => {
        if (!el.classList.contains("visible")) {
          scrollObserver.observe(el)
        }
      })
    }

    if (searchInput) searchInput.addEventListener("input", applyFilters)
    if (budgetFilter) budgetFilter.addEventListener("change", applyFilters)
    if (durationFilter) durationFilter.addEventListener("change", applyFilters)
    if (typeFilter) typeFilter.addEventListener("change", applyFilters)
    if (seasonFilter) seasonFilter.addEventListener("change", applyFilters)

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        if (searchInput) searchInput.value = ""
        if (budgetFilter) budgetFilter.value = ""
        if (durationFilter) durationFilter.value = ""
        if (typeFilter) typeFilter.value = ""
        if (seasonFilter) seasonFilter.value = ""
        applyFilters()
      })
    }
  }

  matchesDuration(duration, filter) {
    const days = Number.parseInt(duration)
    if (filter === "short") return days <= 3
    if (filter === "medium") return days >= 4 && days <= 7
    if (filter === "long") return days > 7
    return true
  }

  findById(id, type) {
    return type === "destination" ? this.destinations.find((d) => d.id === id) : this.packages.find((p) => p.id === id)
  }
}

// ============================================
// BOOKING MANAGER
// ============================================

class BookingManager {
  constructor() {
    this.bookings = this.loadBookings()
    this.currentBooking = null
    this.setupEventListeners()
  }

  loadBookings() {
    const saved = localStorage.getItem("technovanzaBookings")
    return saved ? JSON.parse(saved) : []
  }

  saveBookings() {
    localStorage.setItem("technovanzaBookings", JSON.stringify(this.bookings))
  }

  openBookingModal(item, type) {
    this.currentBooking = { ...item, type }
    const modal = document.getElementById("bookingModal")
    const bookingName = document.getElementById("bookingName")
    const bookingLocation = document.getElementById("bookingLocation")
    const bookingImage = document.getElementById("bookingImage")
    const bookingBasePrice = document.getElementById("bookingBasePrice")
    const bookingDate = document.getElementById("bookingDate")
    const bookingTravelers = document.getElementById("bookingTravelers")

    if (bookingName) bookingName.textContent = item.name
    if (bookingLocation) bookingLocation.textContent = item.location
    if (bookingImage) bookingImage.src = item.image
    if (bookingBasePrice) bookingBasePrice.textContent = `Base Price: ₹${item.price.toLocaleString()}`

    // Set minimum date to today
    if (bookingDate) {
      const today = new Date().toISOString().split("T")[0]
      bookingDate.min = today
      bookingDate.value = today
    }

    if (bookingTravelers) bookingTravelers.value = 1

    this.updatePrice()
    modal.classList.add("active")
  }

  updatePrice() {
    const travelers = Number.parseInt(document.getElementById("bookingTravelers")?.value || 1)
    const basePrice = this.currentBooking.price
    const totalPrice = basePrice * travelers

    const pricePerPerson = document.getElementById("pricePerPerson")
    const numberOfTravelers = document.getElementById("numberOfTravelers")
    const totalPriceElem = document.getElementById("totalPrice")

    if (pricePerPerson) pricePerPerson.textContent = `₹${basePrice.toLocaleString()}`
    if (numberOfTravelers) numberOfTravelers.textContent = travelers
    if (totalPriceElem) totalPriceElem.textContent = `₹${totalPrice.toLocaleString()}`
  }

  confirmBooking(date, travelers) {
    const booking = {
      id: Date.now(),
      ...this.currentBooking,
      date,
      travelers: Number.parseInt(travelers),
      totalPrice: this.currentBooking.price * Number.parseInt(travelers),
      bookedBy: authSystem.currentUser.email,
      bookedAt: new Date().toISOString(),
      status: "confirmed",
    }

    this.bookings.push(booking)
    this.saveBookings()

    // Close booking modal
    document.getElementById("bookingModal").classList.remove("active")

    // Show confirmation
    this.showConfirmation(booking)
  }

  showConfirmation(booking) {
    const modal = document.getElementById("confirmationModal")
    const details = document.getElementById("confirmationDetails")

    if (details) {
      details.innerHTML = `
                <p><strong>Booking ID:</strong> #${booking.id}</p>
                <p><strong>Destination:</strong> ${booking.name}</p>
                <p><strong>Date:</strong> ${new Date(booking.date).toLocaleDateString()}</p>
                <p><strong>Travelers:</strong> ${booking.travelers}</p>
                <p><strong>Total Amount:</strong> ₹${booking.totalPrice.toLocaleString()}</p>
            `
    }

    modal.classList.add("active")

    this.showNotification("🎉 Booking confirmed successfully! Check your email for details.", "success")
  }

  showMyBookings() {
    if (!authSystem.currentUser) {
      authSystem.showNotification("Please login to view bookings", "error")
      authSystem.openModal("loginModal")
      return
    }

    const userBookings = this.bookings.filter((b) => b.bookedBy === authSystem.currentUser.email)
    const bookingsList = document.getElementById("bookingsList")

    if (!bookingsList) return

    if (userBookings.length === 0) {
      bookingsList.innerHTML = '<p style="text-align: center; padding: 40px;">No bookings found</p>'
    } else {
      bookingsList.innerHTML = userBookings
        .map(
          (booking) => `
                <div class="booking-item">
                    <h4>${booking.name}</h4>
                    <p>${booking.location}</p>
                    <div class="booking-item-details">
                        <div class="booking-detail">
                            <strong>Date</strong>
                            <span>${new Date(booking.date).toLocaleDateString()}</span>
                        </div>
                        <div class="booking-detail">
                            <strong>Travelers</strong>
                            <span>${booking.travelers}</span>
                        </div>
                        <div class="booking-detail">
                            <strong>Total Price</strong>
                            <span>₹${booking.totalPrice.toLocaleString()}</span>
                        </div>
                        <div class="booking-detail">
                            <strong>Status</strong>
                            <span style="color: var(--success-color);">✓ ${booking.status}</span>
                        </div>
                    </div>
                </div>
            `,
        )
        .join("")
    }

    document.getElementById("myBookingsModal").classList.add("active")
  }

  setupEventListeners() {
    // Price update on traveler change
    const travelersInput = document.getElementById("bookingTravelers")
    if (travelersInput) {
      travelersInput.addEventListener("input", () => this.updatePrice())
    }

    // Booking form submission
    const bookingForm = document.getElementById("bookingForm")
    if (bookingForm) {
      bookingForm.addEventListener("submit", (e) => {
        e.preventDefault()
        const date = document.getElementById("bookingDate").value
        const travelers = document.getElementById("bookingTravelers").value
        this.confirmBooking(date, travelers)
      })
    }

    // My bookings button
    const myBookingsBtn = document.getElementById("myBookingsBtn")
    const mobileBookingsBtn = document.getElementById("mobileBookingsBtn")

    if (myBookingsBtn) {
      myBookingsBtn.addEventListener("click", (e) => {
        e.preventDefault()
        this.showMyBookings()
      })
    }

    if (mobileBookingsBtn) {
      mobileBookingsBtn.addEventListener("click", (e) => {
        e.preventDefault()
        this.showMyBookings()
      })
    }
  }
}

// ============================================
// FAQ MANAGER
// ============================================

class FAQManager {
  constructor() {
    this.renderFAQ()
  }

  renderFAQ() {
    const faqGrid = document.getElementById("faqGrid")
    if (!faqGrid) return

    faqGrid.innerHTML = faqData
      .map(
        (faq, index) => `
      <div class="faq-item glass-card" data-scroll data-scroll-delay="${index * 50}">
        &nbsp;&nbsp;<div class="faq-question">
          <h3>&nbsp;&nbsp;${faq.question}</h3>
        </div>
        &nbsp;&nbsp;<div class="faq-answer">
          <p>&nbsp;&nbsp;${faq.answer}</p>&nbsp;&nbsp;
        </div>
      </div>
    `,
      )
      .join("")

    // Add click handlers for FAQ accordion
    document.querySelectorAll(".faq-item").forEach((item) => {
      const question = item.querySelector(".faq-question")
      const answer = item.querySelector(".faq-answer")
      const toggle = item.querySelector(".faq-toggle")

      // Add toggle button to question
      if (toggle) {
        question.appendChild(toggle)
      }

      question.addEventListener("click", () => {
        const isOpen = answer.style.maxHeight

        // Close all other FAQs
        document.querySelectorAll(".faq-answer").forEach((a) => {
          a.style.maxHeight = null
          a.classList.remove("active")
        })
        document.querySelectorAll(".faq-toggle").forEach((t) => {
          t.textContent = "+"
        })

        // Toggle current FAQ
        if (!isOpen) {
          answer.style.maxHeight = answer.scrollHeight + "px"
          answer.classList.add("active")
          toggle.textContent = "−"
        }
      })
    })
  }
}

// ============================================
// TESTIMONIALS MANAGER
// ============================================

class TestimonialsManager {
  constructor() {
    this.renderTestimonials()
  }

  renderTestimonials() {
    const testimonialsGrid = document.getElementById("testimonialsGrid")
    if (!testimonialsGrid) return

    testimonialsGrid.innerHTML = testimonialsData
      .map(
        (testimonial, index) => `
      <div class="testimonial-card glass-card" data-scroll data-scroll-delay="${index * 100}">
        <div class="testimonial-rating">
          &nbsp;&nbsp;${"⭐".repeat(testimonial.rating)}
        </div>
        <p class="testimonial-review">&nbsp;&nbsp;"${testimonial.review}"</p>
        <div class="testimonial-author">
          <h4>&nbsp;&nbsp;${testimonial.name}</h4>
          <p>&nbsp;&nbsp;${testimonial.location}</p>&nbsp;&nbsp;
        </div>
      </div>
    `,
      )
      .join("")
  }
}

// ============================================
// ADMIN MANAGER
// ============================================

class AdminManager {
  constructor() {
    this.setupEventListeners()
  }

  openAdminPanel() {
    if (!authSystem.currentUser || authSystem.currentUser.role !== "admin") {
      authSystem.showNotification("Access denied. Admin only.", "error")
      return
    }

    this.updateAdminStats()
    this.renderAdminBookings()
    document.getElementById("adminModal").classList.add("active")
  }

  updateAdminStats() {
    const bookings = bookingManager.bookings
    const users = authSystem.getUsers()

    const totalBookings = bookings.length
    const totalRevenue = bookings.reduce((sum, booking) => sum + booking.totalPrice, 0)
    const totalUsers = users.length

    document.getElementById("adminTotalBookings").textContent = totalBookings
    document.getElementById("adminTotalRevenue").textContent = `₹${totalRevenue.toLocaleString()}`
    document.getElementById("adminTotalUsers").textContent = totalUsers
  }

  renderAdminBookings() {
    const bookingsList = document.getElementById("adminBookingsList")
    if (!bookingsList) return

    const bookings = bookingManager.bookings

    if (bookings.length === 0) {
      bookingsList.innerHTML = '<p style="text-align: center; padding: 40px;">No bookings yet</p>'
      return
    }

    bookingsList.innerHTML = bookings
      .map(
        (booking) => `
      <div class="booking-item">
        <div class="booking-item-details">
          <div>
            <h4>${booking.name}</h4>
            <p>${booking.location}</p>
          </div>
          <div class="booking-detail">
            <strong>Booked By</strong>
            <span>${booking.bookedBy}</span>
          </div>
          <div class="booking-detail">
            <strong>Date</strong>
            <span>${new Date(booking.date).toLocaleDateString()}</span>
          </div>
          <div class="booking-detail">
            <strong>Travelers</strong>
            <span>${booking.travelers}</span>
          </div>
          <div class="booking-detail">
            <strong>Total Price</strong>
            <span>₹${booking.totalPrice.toLocaleString()}</span>
          </div>
          <div class="booking-detail">
            <strong>Status</strong>
            <span style="color: var(--success-color);">✓ ${booking.status}</span>
          </div>
        </div>
      </div>
    `,
      )
      .join("")
  }

  setupEventListeners() {
    const adminBtn = document.getElementById("adminBtn")
    const closeAdmin = document.getElementById("closeAdmin")

    if (adminBtn) {
      adminBtn.addEventListener("click", (e) => {
        e.preventDefault()
        this.openAdminPanel()
      })
    }

    if (closeAdmin) {
      closeAdmin.addEventListener("click", () => {
        document.getElementById("adminModal").classList.remove("active")
      })
    }
  }
}

// ============================================
// POLICY MANAGER
// ============================================

class PolicyManager {
  constructor() {
    this.setupEventListeners()
  }

  setupEventListeners() {
    const privacyLink = document.getElementById("privacyLink")
    const termsLink = document.getElementById("termsLink")
    const closePrivacy = document.getElementById("closePrivacy")
    const closeTerms = document.getElementById("closeTerms")

    if (privacyLink) {
      privacyLink.addEventListener("click", (e) => {
        e.preventDefault()
        document.getElementById("privacyModal").classList.add("active")
      })
    }

    if (termsLink) {
      termsLink.addEventListener("click", (e) => {
        e.preventDefault()
        document.getElementById("termsModal").classList.add("active")
      })
    }

    if (closePrivacy) {
      closePrivacy.addEventListener("click", () => {
        document.getElementById("privacyModal").classList.remove("active")
      })
    }

    if (closeTerms) {
      closeTerms.addEventListener("click", () => {
        document.getElementById("termsModal").classList.remove("active")
      })
    }
  }
}

// ============================================
// WISHLIST MANAGER
// ============================================

class WishlistManager {
  constructor() {
    this.wishlist = this.loadWishlist()
    this.setupEventListeners()
  }

  loadWishlist() {
    const saved = localStorage.getItem("technovanzaWishlist")
    return saved ? JSON.parse(saved) : []
  }

  saveWishlist() {
    localStorage.setItem("technovanzaWishlist", JSON.stringify(this.wishlist))
  }

  toggle(id, type, data) {
    if (!authSystem.currentUser) {
      authSystem.showNotification("Please login to add to wishlist", "error")
      authSystem.openModal("loginModal")
      return
    }

    const index = this.wishlist.findIndex(
      (item) => item.id === id && item.type === type && item.user === authSystem.currentUser.email,
    )

    if (index > -1) {
      this.wishlist.splice(index, 1)
      authSystem.showNotification("Removed from wishlist", "success")
    } else {
      this.wishlist.push({
        ...data,
        type,
        user: authSystem.currentUser.email,
        addedAt: new Date().toISOString(),
      })
      authSystem.showNotification("Added to wishlist", "success")
    }

    this.saveWishlist()
    this.updateCount()
  }

  isInWishlist(id, type) {
    if (!authSystem.currentUser) return false
    return this.wishlist.some(
      (item) => item.id === id && item.type === type && item.user === authSystem.currentUser.email,
    )
  }

  updateCount() {
    if (typeof authSystem === "undefined" || !authSystem || !authSystem.currentUser) {
      const counts = document.querySelectorAll("#wishlistCount, #mobileWishlistCount")
      counts.forEach((count) => (count.textContent = "0"))
      return
    }

    const userWishlist = this.wishlist.filter((item) => item.user === authSystem.currentUser.email)
    const counts = document.querySelectorAll("#wishlistCount, #mobileWishlistCount")
    counts.forEach((count) => (count.textContent = userWishlist.length))
  }

  showWishlist() {
    if (!authSystem.currentUser) {
      authSystem.showNotification("Please login to view wishlist", "error")
      authSystem.openModal("loginModal")
      return
    }

    const userWishlist = this.wishlist.filter((item) => item.user === authSystem.currentUser.email)
    const wishlistContent = document.getElementById("wishlistContent")

    if (!wishlistContent) return

    if (userWishlist.length === 0) {
      wishlistContent.innerHTML = '<p style="text-align: center; padding: 40px;">Your wishlist is empty</p>'
    } else {
      wishlistContent.innerHTML = userWishlist
        .map(
          (item) => `
                <div class="wishlist-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="wishlist-info">
                        <h4>${item.name}</h4>
                        <p>${item.location}</p>
                        <p class="wishlist-details">${item.duration} • ${item.type.charAt(0).toUpperCase() + item.type.slice(1)}</p>
                        <p class="wishlist-price">₹${item.price.toLocaleString()}</p>
                    </div>
                    <button class="wishlist-remove" data-id="${item.id}" data-type="${item.type}">×</button>
                </div>
            `,
        )
        .join("")

      // Add remove listeners
      wishlistContent.querySelectorAll(".wishlist-remove").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const id = Number.parseInt(btn.dataset.id)
          const type = btn.dataset.type
          this.toggle(id, type, null)
          this.showWishlist() // Refresh
        })
      })
    }

    document.getElementById("wishlistModal").classList.add("active")
  }

  setupEventListeners() {
    const wishlistBtn = document.getElementById("wishlistBtn")
    const mobileWishlistBtn = document.getElementById("mobileWishlistBtn")

    if (wishlistBtn) {
      wishlistBtn.addEventListener("click", () => this.showWishlist())
    }

    if (mobileWishlistBtn) {
      mobileWishlistBtn.addEventListener("click", (e) => {
        e.preventDefault()
        this.showWishlist()
      })
    }
  }
}

// ============================================
// INITIALIZE SYSTEMS
// ============================================

const themeManager = new ThemeManager()
const wishlistManager = new WishlistManager()
const authSystem = new AuthSystem()
const destinationsManager = new DestinationsManager()
const bookingManager = new BookingManager()
const faqManager = new FAQManager()
const testimonialsManager = new TestimonialsManager()
const adminManager = new AdminManager()
const policyManager = new PolicyManager()

authSystem.init()

// ============================================
// UI INTERACTIONS
// ============================================

// Modal Controls
const modalControls = [
  { btn: "loginBtn", modal: "loginModal", close: "closeLogin" },
  { btn: "signupBtn", modal: "signupModal", close: "closeSignup" },
  { close: "closeBooking", modal: "bookingModal" },
  { close: "closeMyBookings", modal: "myBookingsModal" },
  { close: "closeWishlist", modal: "wishlistModal" },
  { close: "closeConfirmation", modal: "confirmationModal" },
  { btn: "confirmationOk", modal: "confirmationModal" },
]

modalControls.forEach(({ btn, modal, close }) => {
  if (btn) {
    const btnElem = document.getElementById(btn)
    if (btnElem) {
      btnElem.addEventListener("click", () => {
        const modalElem = document.getElementById(modal)
        if (btn === "loginBtn" || btn === "signupBtn") {
          // Open login/signup modals
          modalElem.classList.add("active")
        } else {
          // Close other modals (confirmationOk)
          modalElem.classList.remove("active")
          if (btn === "confirmationOk") {
            authSystem.showNotification("Your booking details have been saved. Have a great trip!", "success")
          }
        }
      })
    }
  }
  if (close) {
    const closeElem = document.getElementById(close)
    if (closeElem) {
      closeElem.addEventListener("click", () => {
        document.getElementById(modal).classList.remove("active")
      })
    }
  }
})

// Modal form switches
document.getElementById("switchToSignup")?.addEventListener("click", (e) => {
  e.preventDefault()
  document.getElementById("loginModal").classList.remove("active")
  document.getElementById("signupModal").classList.add("active")
})

document.getElementById("switchToLogin")?.addEventListener("click", (e) => {
  e.preventDefault()
  document.getElementById("signupModal").classList.remove("active")
  document.getElementById("loginModal").classList.add("active")
})

// Close modal on outside click
window.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal")) {
    e.target.classList.remove("active")
  }
})

// User menu dropdown
const userMenuToggle = document.getElementById("userMenuToggle")
const userDropdown = document.getElementById("userDropdown")

if (userMenuToggle) {
  userMenuToggle.addEventListener("click", () => {
    userDropdown.classList.toggle("active")
  })
}

// Navbar scroll effect
const navbar = document.getElementById("navbar")
let lastScroll = 0

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  if (currentScroll > 100) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }

  // Update scroll progress bar
  const scrollProgress = document.querySelector(".scroll-progress")
  const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
  const scrollPercent = (currentScroll / docHeight) * 100
  if (scrollProgress) {
    scrollProgress.style.width = scrollPercent + "%"
  }

  lastScroll = currentScroll
})

// Mobile menu toggle
const hamburger = document.getElementById("hamburger")
const navMenu = document.getElementById("navMenu")

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active")
    hamburger.classList.toggle("active")
  })
}

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (window.innerWidth <= 768) {
    if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
      navMenu.classList.remove("active")
      hamburger.classList.remove("active")
    }
  }
})

// Close mobile menu on window resize to desktop
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    navMenu.classList.remove("active")
    hamburger.classList.remove("active")
  }
})

// Close mobile menu on link click
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active")
  })
})

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Scroll animations
const scrollObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.scrollDelay || 0
        setTimeout(() => {
          entry.target.classList.add("visible")
        }, delay)
      }
    })
  },
  {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
  },
)

document.querySelectorAll("[data-scroll]").forEach((el) => {
  scrollObserver.observe(el)
})

// Counter animation for stats
const animateCounter = (element, target) => {
  let current = 0
  const increment = target / 100
  const timer = setInterval(() => {
    current += increment
    if (current >= target) {
      element.textContent = target.toLocaleString() + (target === 98 ? "%" : "+")
      clearInterval(timer)
    } else {
      element.textContent = Math.floor(current).toLocaleString()
    }
  }, 20)
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = Number.parseInt(entry.target.dataset.target)
        animateCounter(entry.target, target)
        statsObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.5 },
)

document.querySelectorAll(".stat-number").forEach((stat) => {
  statsObserver.observe(stat)
})

// Contact form submission
const contactForm = document.getElementById("contactForm")
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    if (!authSystem.currentUser) {
      authSystem.showNotification("Please login to send a message", "error")
      authSystem.openModal("loginModal")
      return
    }

    // Save message
    const messages = JSON.parse(localStorage.getItem("technovanzaMessages") || "[]")
    messages.push({
      name: document.getElementById("contactName").value,
      email: document.getElementById("contactEmail").value,
      message: document.getElementById("contactMessage").value,
      date: new Date().toISOString(),
    })
    localStorage.setItem("technovanzaMessages", JSON.stringify(messages))

    authSystem.showNotification("Message sent successfully!", "success")
    e.target.reset()
  })
}

// Hero CTA button
const heroCTA = document.querySelector(".hero .btn-large")
if (heroCTA) {
  heroCTA.addEventListener("click", () => {
    document.querySelector("#destinations")?.scrollIntoView({ behavior: "smooth" })
  })
}

console.log("[v0] Technovanza Tourism website initialized successfully")
console.log("[v0] Theme system ready")
console.log("[v0] All features loaded and working")

// Add click handler to logo to redirect to landing page
const logo = document.querySelector(".logo")
if (logo) {
  logo.addEventListener("click", () => {
    window.location.href = "landing.html"
  })
}

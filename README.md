# Technovanza Tourism Website

A professional, fully-functional tourism website built with pure HTML, CSS, and JavaScript (no frameworks).

## Features

### 🎨 Design & UX
- **Dark/Light Theme Toggle** - Switch between dark and light modes
- **Glassmorphism UI** - Modern frosted glass design elements
- **Smooth Animations** - Scroll animations, hover effects, and transitions
- **Fully Responsive** - Works perfectly on mobile, tablet, and desktop
- **Beautiful Gradients** - Animated background with floating orbs

### 🔐 Authentication System
- User registration with validation
- Secure login system
- Password confirmation
- Input sanitization
- Form validation (email format, password length, etc.)

### 🏖️ Destinations & Packages
- **12 Featured Destinations** - Real Indian locations with images
- **8 Travel Packages** - Complete tour packages with inclusions
- **Smart Filters** - Filter by budget, duration, type, and season
- **Live Search** - Real-time search functionality
- **Wishlist System** - Save favorite destinations and packages

### 📅 Booking System
- Date selection with validation
- Dynamic traveler count
- Real-time price calculation
- Booking confirmation page
- Booking history dashboard

### 💰 Currency
- All prices in Indian Rupees (₹)
- Proper formatting with thousand separators

### 🌍 Multilingual Support
- English and Hindi language options
- Easy to extend with more languages

### 📊 Admin Dashboard
- Manage destinations and packages
- View all bookings
- View user messages
- (Note: Admin features accessible when logged in as admin)

### 🎯 Additional Features
- Scroll progress indicator
- Statistics counter animation
- Contact form with message storage
- User dashboard with booking history
- Mobile-friendly navigation menu
- Loading states and notifications

## How to Use

### Option 1: Direct Use
1. Download the ZIP file from v0
2. Extract all files
3. Open `index.html` in your web browser

### Option 2: Local Web Server (Recommended)
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js http-server
npx http-server

# Then open http://localhost:8000 in your browser
```

## File Structure

```
technovanza-tourism/
├── index.html          # Main HTML file
├── styles.css          # All styles with theme support
├── script.js           # Complete JavaScript functionality
└── README.md           # This file
```

## Technical Details

### No Package.json Needed
This is a pure HTML/CSS/JavaScript project with **no dependencies**. It doesn't require:
- npm or package managers
- Build tools
- Frameworks like React or Vue
- Any installation process

### Data Storage
All data is stored in browser's `localStorage`:
- User accounts
- Bookings
- Wishlist items
- Messages
- Theme preferences
- Destinations and packages

### Responsive Breakpoints
- Mobile: < 480px
- Tablet: 481px - 768px
- Desktop: > 768px

### Browser Support
Works on all modern browsers:
- Chrome / Edge
- Firefox
- Safari
- Opera

## Default Test Accounts

You can create your own account, or use these for testing:

**Regular User:**
- Email: user@test.com
- Password: test123

**Admin User:**
- Email: admin@test.com  
- Password: admin123

(Note: You'll need to create these accounts first via the signup form)

## Troubleshooting

### Issue: Destinations and Packages Not Loading

**Solution 1 - Hard Refresh:**
```
Windows/Linux: Ctrl + Shift + R
Mac: Cmd + Shift + R
```

**Solution 2 - Check Browser Console:**
1. Press F12 to open Developer Tools
2. Go to "Console" tab
3. Look for any error messages
4. You should see: "[v0] Technovanza Tourism website initialized successfully"

**Solution 3 - Clear Cache and Storage:**
1. Press F12
2. Go to "Application" tab (Chrome) or "Storage" tab (Firefox)
3. Under "Local Storage", click your site
4. Click "Clear All"
5. Refresh the page

**Solution 4 - Use Local Server:**
Images may not load properly when opening HTML directly. Use a local server:
```bash
# Using Python
python -m http.server 8000

# Then open http://localhost:8000
```

### Issue: Login/Signup Forms Not Working

**Check These:**
1. Make sure you're filling all required fields
2. Email must be in valid format (e.g., user@example.com)
3. Password must be at least 6 characters
4. For signup, both passwords must match
5. Check browser console (F12) for error messages

**Reset Everything:**
```javascript
// Paste this in browser console (F12)
localStorage.clear();
location.reload();
```

### Issue: Wishlist Heart Icon (❤️) Not Working

**Solution:**
- You must be logged in to use wishlist
- After login, click the heart icon again
- Check notifications in top-right for confirmation

### Issue: Images Not Displaying

**If using file:// protocol:**
1. Download and run a local server (see above)
2. Or check that image files are in `/public/` folder
3. Make sure image paths in script.js match your folder structure

**Quick Fix:**
Images are placeholder URLs. They will work when:
- Hosted on a web server
- Using a local development server

### Issue: Theme Toggle Not Working

**Solution:**
1. Click the moon (🌙) or sun (☀️) icon in top-right
2. Check browser console for errors
3. Try clearing localStorage and refresh

### Issue: Mobile Menu Not Opening

**Solution:**
1. Click the hamburger menu (three lines) in top-right on mobile
2. Make sure viewport is less than 768px wide
3. Resize browser window or use device emulation (F12 → Toggle device toolbar)

### Issue: Admin Panel Not Visible

**To Get Admin Access:**
1. Create a regular account first
2. Press F12 to open console
3. Paste and run this code:
```javascript
let users = JSON.parse(localStorage.getItem('technovanzaUsers') || '[]');
if(users.length > 0) { 
  users[0].role = 'admin'; 
  localStorage.setItem('technovanzaUsers', JSON.stringify(users));
  alert('Admin access granted! Please logout and login again.');
}
```
4. Logout and login again
5. Admin Panel option will appear in user menu

### General Debugging Steps

1. **Check Console Logs:**
   - Press F12
   - Look for "[v0]" messages confirming initialization
   - Any red errors indicate problems

2. **Verify Files:**
   - index.html
   - styles.css  
   - script.js
   - All three files must be in same folder

3. **Browser Compatibility:**
   - Use modern browsers (Chrome, Firefox, Safari, Edge)
   - Update to latest version
   - Disable browser extensions that might interfere

4. **Network Issues:**
   - If behind firewall/proxy, some features may not work
   - Try different network or disable VPN

5. **Start Fresh:**
```javascript
// Complete reset - paste in console
localStorage.clear();
sessionStorage.clear();
location.reload();
```

## Key Features Explained

### Theme Toggle
- Click the moon/sun icon in top-right corner
- Switches entire site between dark and light themes
- Preference is saved in localStorage

### Search & Filters
Use the search panel to filter by:
- **Search Bar**: Filter by destination/package name or location
- **Budget**: Budget (< ₹30,000), Moderate (₹30,000-75,000), Luxury (> ₹75,000)
- **Duration**: Short (1-3 days), Medium (4-7 days), Long (7+ days)
- **Type**: Adventure, Family, Honeymoon, Cultural
- **Season**: Summer, Winter, Monsoon, All Year

### Booking Process
1. Browse destinations or packages
2. Click "Explore Now" or "Book Now"
3. Login if not already logged in
4. Select travel date and number of travelers
5. See real-time price calculation
6. Confirm booking
7. View confirmation with booking ID

### Wishlist
- Click the heart icon on any destination/package card
- Must be logged in
- View all wishlist items by clicking the wishlist button (❤️) in navbar
- Remove items easily from wishlist modal

### My Bookings
- Access from user menu dropdown
- Shows all your confirmed bookings
- Displays booking details, dates, travelers, and prices

## Security Features

- Email validation
- Password length requirements (minimum 6 characters)
- Input sanitization (removes <> characters)
- XSS prevention through proper escaping
- Form validation on both client side

## Performance Optimizations

- Lazy loading for images
- CSS animations (GPU-accelerated)
- Efficient DOM manipulation
- Intersection Observer for scroll animations
- Minimal repaints and reflows

## Customization

### Adding New Destinations
Edit the `destinationsData` array in `script.js`:

```javascript
{
    id: 13,
    name: "Your Destination",
    location: "City, State",
    image: "/placeholder.svg?height=400&width=600",
    description: "Description text",
    price: 25000,
    duration: "3 Days",
    type: "adventure", // adventure, family, honeymoon, cultural
    season: "winter", // summer, winter, monsoon, all-year
    budget: "budget" // budget, moderate, luxury
}
```

### Changing Colors
Edit CSS variables in `styles.css`:

```css
:root {
  --primary-color: #0066cc;
  --secondary-color: #ff6b35;
  --accent-color: #ffa500;
}
```

### Adding Languages
Extend the translations object in `script.js` and add options to the language selector.

## Support

For issues or questions:
1. Check browser console for errors (F12)
2. Ensure all files are in the same directory
3. Clear browser cache and localStorage if needed
4. Try in incognito/private mode

## Credits

**Built with:**
- Pure HTML5
- Pure CSS3 (with CSS Grid and Flexbox)
- Vanilla JavaScript (ES6+)
- Google Fonts (Playfair Display, Inter)

**No external libraries or frameworks used!**

---

Enjoy your Technovanza Tourism website! 🌍✈️

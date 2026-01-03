# Technovanza Tourism - Setup Instructions

## Quick Start (No Installation Required!)

This website is built with **pure HTML, CSS, and JavaScript** - no frameworks, no build tools, no npm packages needed!

### Option 1: Direct File Opening (Simplest)
1. Extract all files to a folder
2. Double-click `index.html`
3. The website will open in your default browser

**Note:** Some features like images may not load properly due to browser security restrictions. Use Option 2 for full functionality.

### Option 2: Local Server (Recommended)

#### Using Python (Recommended)
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Then open: `http://localhost:8000`

#### Using Node.js
```bash
npx serve
```

#### Using PHP
```bash
php -S localhost:8000
```

#### Using VS Code
1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

## File Structure

```
technovanza-tourism/
├── index.html          # Main HTML file
├── styles.css          # All styling
├── script.js           # All functionality
├── README.md           # Documentation
├── SETUP-INSTRUCTIONS.md (this file)
└── public/            # Images folder
    ├── taj-mahal-agra-india-monument.jpg
    ├── kerala-backwaters-houseboat-india.jpg
    ├── ladakh-mountains-pangong-lake.jpg
    └── ... (other destination images)
```

## Features

### User Features
- ✅ Login/Signup with email validation
- ✅ Browse 12 destinations across India
- ✅ View 8 complete tour packages
- ✅ Search and filter destinations
- ✅ Add items to wishlist (requires login)
- ✅ Book trips with traveler count
- ✅ View booking history
- ✅ Dark/Light theme toggle
- ✅ Multilingual support (English/Hindi)
- ✅ Fully mobile responsive
- ✅ Contact form
- ✅ Smooth animations and scrollytelling

### Admin Features
- ✅ Admin dashboard (login as admin)
- ✅ View all bookings
- ✅ View user messages
- ✅ Manage destinations and packages

## How to Use

### 1. First Time Setup
- Open the website
- Click "Sign Up" button
- Enter your details (name, email, password)
- You're logged in automatically!

### 2. Browse Destinations
- Scroll to "Featured Destinations" section
- Use filters to find your perfect trip:
  - Budget (Budget/Moderate/Luxury)
  - Duration (Short/Medium/Long)
  - Type (Adventure/Family/Honeymoon/Cultural)
  - Season (Summer/Winter/Monsoon/All Year)

### 3. Add to Wishlist
- Click the heart (🤍) icon on any destination
- It will turn red (❤️) when added
- View your wishlist by clicking the heart in the navbar

### 4. Book a Trip
- Click "Explore Now" or "Book Now" on any destination/package
- Select your travel date
- Choose number of travelers
- See price breakdown automatically
- Click "Confirm Booking"
- View confirmation details

### 5. View Your Bookings
- Click your name in the navbar
- Select "My Bookings"
- See all your confirmed trips

### 6. Admin Access
**Default Admin Account:**
- Email: admin@technovanza.com
- Password: admin123

After logging in as admin:
- Click your name → "Admin Panel"
- View all bookings, messages, destinations, and packages

### 7. Theme Toggle
- Click the moon (🌙) or sun (☀️) icon in top-right
- Switches between dark and light themes
- Preference is saved automatically

### 8. Language Support
- Select language from dropdown (top-right)
- Choose between English and हिंदी

## Data Storage

All data is stored in browser's **localStorage**:
- User accounts
- Bookings
- Wishlist
- Messages
- Theme preference

### To Reset Everything:
1. Press `F12` to open DevTools
2. Go to "Application" tab
3. Click "Local Storage" → Your site
4. Right-click → "Clear"
5. Refresh the page

### To View Stored Data:
1. Press `F12`
2. Go to "Console" tab
3. Type: `localStorage`
4. See all saved data

## Troubleshooting

### Problem: Destinations not showing
**Solution:**
1. Check browser console (F12 → Console)
2. Look for errors
3. Make sure JavaScript is enabled
4. Try refreshing (Ctrl+Shift+R)

### Problem: Images not loading
**Solution:**
1. Use a local server (see Option 2 above)
2. Check if images are in `/public/` folder
3. Verify image file names match code

### Problem: Login not working
**Solution:**
1. Clear localStorage (see above)
2. Refresh page
3. Try creating a new account

### Problem: Blank page
**Solution:**
1. Check console for JavaScript errors
2. Verify all 3 files (HTML, CSS, JS) are present
3. Make sure files are in the same directory

### Problem: Styles not applying
**Solution:**
1. Hard refresh (Ctrl+Shift+R)
2. Clear browser cache
3. Check `styles.css` is in same folder as `index.html`

## Browser Compatibility

✅ Chrome 90+
✅ Firefox 88+
✅ Safari 14+
✅ Edge 90+
✅ All mobile browsers

## Currency

All prices are in Indian Rupees (₹)

## No Internet Required

Once loaded, the website works completely offline (except for Google Fonts).

## Security Notes

- Passwords are stored in plain text in localStorage
- This is for demonstration purposes only
- For production, use proper backend authentication
- Never store sensitive data in localStorage

## Testing Accounts

### Regular User
Create any account with:
- Name: (any name)
- Email: (any valid email format)
- Password: (min 6 characters)

### Admin User
- Email: admin@technovanza.com
- Password: admin123

## Support

If you encounter issues:
1. Check console for errors (F12 → Console)
2. Clear localStorage and try again
3. Use a local server instead of direct file opening
4. Ensure all files are in the correct location

## That's It!

Enjoy exploring Technovanza Tourism! 🌍✈️

---

**Built with pure HTML, CSS, and JavaScript**
No frameworks • No dependencies • No build process

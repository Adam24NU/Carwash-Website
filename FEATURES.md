# Carwash Website - Features & Documentation

## 🎉 Project Overview

A modern, professional, and fully responsive bilingual website for a premium car wash service located at Väla Centrum in Helsingborg.

## ✨ Key Features

### 🌐 Bilingual Support (Swedish/English)
- Complete content translation for all sections
- Language toggle in navigation (SV/EN buttons)
- Persistent language selection
- All text, buttons, and forms translated

### 📱 Fully Responsive Design
- Mobile-first approach
- Hamburger menu for mobile devices
- Optimized layouts for all screen sizes
- Touch-friendly interface

### 🎨 Modern UI/UX
- Clean, minimal design with white and blue color scheme
- Smooth animations and transitions
- Professional car wash imagery
- Card-based layouts
- Hover effects and visual feedback
- Glass morphism effects on navigation

### 🏠 Home Section
- Full-screen hero with background image
- Company slogan: "Ni shoppar! Vi tvättar er bil!"
- Two prominent CTA buttons:
  - "Boka Nu" (Book Now)
  - "Se Priser" (View Prices)
- Smooth scroll navigation

### ℹ️ About Section
- Company description and value proposition
- Key features highlighted:
  - Professional hand wash
  - Experienced staff
  - Eco-friendly products
  - Convenient Väla Centrum location
- Professional service image

### 💰 Services & Pricing Section
- **4 Service Packages:**
  1. **Standardtvätt** (from 395 kr)
     - Exterior hand wash
     - Wheel cleaning
     - Drying
     - Windows & mirrors
  
  2. **Premium Tvätt** (from 595 kr) - POPULAR
     - All Standard features
     - Wax treatment
     - Tire shine
     - Interior cleaning
  
  3. **In & Ut Premium** (from 1195 kr)
     - Complete exterior wash
     - Full interior cleaning
     - Wax treatment
     - Dashboard & leather treatment
  
  4. **Fullständig Rekonditionering** (from 2995 kr)
     - All Premium features
     - Polish & waxing
     - Deep interior cleaning
     - Engine bay cleaning

- **Add-on Services:**
  - Upholstery cleaning (from 995 kr)
  - Engine bay cleaning (from 395 kr)
  - Headlight restoration (495 kr per light)
  - Pet hair removal (from 395 kr)
  - Decal & paint protection (by quote)

- Visual "Populär" badge on most popular package
- Pricing disclaimer: "Prices may vary depending on vehicle size and condition"

### 🖼️ Gallery Section
- Professional image grid (3 columns on desktop, responsive)
- 6 high-quality images showing:
  - Car detailing work
  - Washing processes
  - Clean results
  - Facility operations
- Hover effects on images

### 📞 Contact & Booking Section
- **Online Booking Form:**
  - Name (required)
  - Phone (required)
  - Email (required)
  - Service selection dropdown (required)
  - Preferred date picker (required, future dates only)
  - Vehicle type (optional)
  - Message field (optional)
  - Form validation
  - Success/error messages
  - Data saved to MongoDB database

- **Contact Information Card:**
  - Phone: +46 123 456 789
  - Email: info@yourdomain.com
  - Address: Väla Centrum, Helsingborg
  - Opening Hours: 
    - Mon-Fri: 10:00 - 19:00
    - Sat-Sun: 10:00 - 18:00
  - WhatsApp button with direct link

- **Map Placeholder:**
  - Ready for Google Maps integration
  - Shows location information

### ⭐ Reviews Section
- **Google Review CTA:**
  - Prominent call-to-action for leaving reviews
  - Direct link to Google reviews (placeholder)
  
- **Special Discount Info:**
  - Highlighted offer for Väla Centrum employees
  - Eye-catching design with icons

### 🦶 Footer
- **Company Info:**
  - Logo and tagline
  - Brief description
  
- **Quick Links:**
  - All main sections
  - Smooth scroll navigation
  
- **Contact Details:**
  - Email, phone, address
  - Opening hours
  
- **Copyright:**
  - Current year automatically updated
  - Rights reserved text

## 🛠️ Technical Stack

### Frontend
- **React 18** - Modern UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls
- **React Scroll** - Smooth scrolling

### Backend
- **FastAPI** - Modern Python web framework
- **Python 3.9+** - Programming language
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation

### Database
- **MongoDB** - NoSQL database
- **PyMongo** - MongoDB driver

## 🔌 API Endpoints

### Backend API (http://localhost:8001)

1. **Health Check**
   - `GET /api/health`
   - Returns database connection status

2. **Create Booking**
   - `POST /api/bookings`
   - Body: `{ name, phone, email, service, date, vehicle_type?, message? }`
   - Returns: `{ success, message, booking_id }`

3. **Get All Bookings**
   - `GET /api/bookings`
   - Returns: Array of all bookings

4. **Get Single Booking**
   - `GET /api/bookings/{booking_id}`
   - Returns: Single booking details

## 📦 Data Models

### Booking Model
```javascript
{
  id: "uuid",
  name: "string",
  phone: "string",
  email: "string",
  service: "string",
  date: "YYYY-MM-DD",
  vehicle_type: "string (optional)",
  message: "string (optional)",
  created_at: "ISO timestamp",
  status: "pending"
}
```

## 🎯 SEO Optimization

- **Meta Tags:**
  - Title: "Carwash - Premium Car Wash at Vala Centrum"
  - Description: Professional car wash service information
  - Keywords: biltvätt helsingborg, biltvätt väla centrum, handtvätt bilar, etc.

- **Semantic HTML:**
  - Proper heading hierarchy
  - Section elements
  - Alt text for images

- **Performance:**
  - Lazy loading for gallery images
  - Optimized image quality
  - Smooth animations with CSS

## 🚀 Deployment Information

### Services Running
- **Backend:** Port 8001 (via supervisor)
- **Frontend:** Port 3000 (via supervisor)
- **MongoDB:** Port 27017 (via supervisor)

### Environment Variables
- Backend: `MONGO_URL` (MongoDB connection)
- Frontend: `REACT_APP_BACKEND_URL` (API endpoint)

### Start Services
```bash
sudo supervisorctl restart all
```

### Check Status
```bash
sudo supervisorctl status
```

## 📝 Future Enhancements (To Be Added Later)

1. **Email Integration**
   - Send confirmation emails on booking
   - Admin notifications

2. **Google Maps Integration**
   - Replace map placeholder with real map
   - Show exact location at Väla Centrum

3. **Instagram Feed**
   - Connect gallery to Instagram
   - Show latest posts

4. **Booking Management**
   - Admin dashboard
   - Booking status updates
   - Calendar view

5. **Payment Integration**
   - Online payment option
   - Deposit system

6. **Customer Reviews**
   - Display Google reviews on site
   - Review carousel

7. **Online Chat**
   - WhatsApp widget
   - Live chat support

## 📞 Contact & Support

For any questions or modifications:
- Email: info@yourdomain.com
- Phone: +46 123 456 789
- Location: Väla Centrum, Helsingborg

---

**Built with ❤️ by E1 - Emergent AI Agent**
*Current version: 1.0.0*
*Date: November 2025*

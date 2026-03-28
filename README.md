# Carwash — UK Small Business Website Template

A clean, conversion-focused website template for a local car wash or detailing business.
Built as a portfolio demo for a small web studio. Fully responsive and mobile-first.

## Features

- Hero with social proof pill and dual CTA
- Stats strip (cars washed, rating, years in business)
- Services & pricing cards with individual booking CTAs
- Why Choose Us section with feature list and image
- Testimonials with star ratings
- Lazy-loaded gallery with hover captions
- FAQ accordion
- Booking/contact form connected to a FastAPI backend
- Sidebar with opening hours and WhatsApp button
- Smooth scroll navigation

## Tech Stack

- **Frontend:** React 18, Tailwind CSS 3.3
- **Backend:** FastAPI (Python)
- **Database:** MongoDB
- **HTTP:** Axios

## Running Locally

**Backend**
```bash
cd backend
pip install -r requirements.txt
python server.py
```

**Frontend**
```bash
cd frontend
yarn install
yarn start
```

The frontend runs on `http://localhost:3000` and expects the backend at `http://localhost:8001`.
To change the backend URL, set `REACT_APP_BACKEND_URL` in `frontend/.env`.

## Customising Business Details

All business-specific content lives at the top of `frontend/src/App.js` as plain data arrays.
No digging through JSX needed.

| What to change | Where |
|---|---|
| Services, prices, descriptions | `services` array |
| Add-on services and prices | `addons` array |
| Testimonials | `testimonials` array |
| FAQ questions and answers | `faqs` array |
| Booking form service options | `serviceOptions` array |
| Opening hours | `openingHours` array |
| Hero headline and subheadline | Search for `hero-title` in `App.js` |
| Stats strip numbers | Search for `stats-section` in `App.js` |
| Phone, email, address | Search for `Contact Details` in `App.js` |
| WhatsApp link | Update `wa.me/44...` href |
| Google review link | Update `g.page/r/YOUR_GOOGLE_PLACE_ID` href |
| Hero background image | Update the `backgroundImage` URL in the Hero section |

## Notes

- Replace all placeholder contact details (phone, email, address) before going live.
- Replace `YOUR_GOOGLE_PLACE_ID` in the review link with the business's actual Google Place ID.
- The backend booking API endpoint is `/api/bookings` — see `backend/server.py` for the schema.

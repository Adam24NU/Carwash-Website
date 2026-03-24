# Carwash Website

A modern, bilingual car wash website with online booking, pricing, gallery, and contact sections.

## Features

- 🌐 Bilingual (Swedish/English)
- 📱 Fully responsive design
- 🎨 Modern UI with Tailwind CSS
- 📅 Online booking system
- 🖼️ Professional image gallery
- 💼 Service packages with pricing
- 📧 Contact form
- ⭐ Reviews section

## Tech Stack

- **Frontend**: React 18, Tailwind CSS
- **Backend**: FastAPI, Python
- **Database**: MongoDB

## Getting Started

### Prerequisites

- Node.js 16+
- Python 3.9+
- MongoDB

### Installation

1. Install backend dependencies:
```bash
cd backend
pip install -r requirements.txt
```

2. Install frontend dependencies:
```bash
cd frontend
yarn install
```

### Running the Application

Use supervisor to run all services:
```bash
sudo supervisorctl restart all
```

Or manually:

**Backend:**
```bash
cd backend
python server.py
```

**Frontend:**
```bash
cd frontend
yarn start
```

## Project Structure

```
/app/
├── backend/
│   ├── server.py
│   ├── requirements.txt
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   ├── package.json
│   └── .env
└── README.md
```

## Contact

- Email: info@yourdomain.com
- Location: Väla Centrum, Helsingborg

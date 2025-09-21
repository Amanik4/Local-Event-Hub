# Local Event Hub

A modern web application for discovering, creating, and managing local events.

[![React](https://img.shields.io/badge/Frontend-React-blue)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js-green)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS-38B2AC)](https://tailwindcss.com/)

## 📋 Project Overview

Local Event Hub is a comprehensive platform that connects communities through local events. Users can discover events happening near them, create their own events, and manage their event attendance.

### Key Features

- **Event Discovery**: Browse and search for local events by category, date, location, and price
- **Event Creation**: Create and manage your own events with a user-friendly form
- **Event Details**: Comprehensive event information with maps, organizer details, and attendee counts
- **Booking System**: Simple ticket booking process with confirmation
- **User Profiles**: Personalized profiles with event history
- **Responsive Design**: Fully responsive interface that works on all devices
- **Dark Mode**: Optional dark theme for comfortable viewing in low-light conditions

## 🏗️ Project Structure

```
local-event-hub/
│
├── client/                          # Frontend (React + Vite)
│   ├── public/                      # Static assets
│   ├── src/
│   │   ├── assets/                  # Images, icons, fonts
│   │   ├── components/              # Reusable UI components
│   │   │   ├── layout/              # Layout components (Navbar, Footer)
│   │   │   ├── event/               # Event-related components (EventCard, SearchBar)
│   │   │   └── ui/                  # Generic UI components
│   │   ├── pages/                   # Page components
│   │   │   ├── Home.jsx             # Home page
│   │   │   ├── Events.jsx           # Events listing page
│   │   │   ├── EventDetails.jsx     # Event details page
│   │   │   ├── CreateEvent.jsx      # Create event page
│   │   │   ├── Profile.jsx          # User profile page
│   │   │   ├── Login.jsx            # Login page
│   │   │   └── Register.jsx         # Register page
│   │   ├── hooks/                   # Custom React hooks
│   │   ├── services/                # API services
│   │   ├── utils/                   # Utility functions
│   │   ├── styles/                  # Global styles and Tailwind config
│   │   ├── App.jsx                  # Root component
│   │   └── main.jsx                 # Entry point
│   ├── index.html                   # HTML template
│   ├── vite.config.js               # Vite configuration
│   ├── tailwind.config.js           # Tailwind CSS configuration
│   ├── postcss.config.js            # PostCSS configuration
│   └── package.json                 # Client dependencies
│
├── server/                          # Backend (Node.js + Express)
│   ├── controllers/                 # Request handlers
│   ├── models/                     # Database models
│   ├── routes/                     # API routes
│   ├── middleware/                 # Custom middleware
│   ├── config/                     # Configuration files
│   ├── utils/                      # Utility functions
│   ├── services/                   # Business logic services
│   ├── server.js                   # Entry point
│   └── package.json                # Server dependencies
│
├── README.md                       # Project overview
├── UX_UI_DOCUMENTATION.md          # UX/UI design documentation
├── PROJECT_STRUCTURE.md            # Detailed project structure
└── package.json                    # Root package.json with workspace scripts
```

## 🎨 UX/UI Design Principles

1. **Mobile-First Approach**: Fully responsive design that works on all devices
2. **Intuitive Navigation**: Clear navigation with breadcrumbs and consistent layout
3. **Fast Loading**: Optimized images and lazy loading for better performance
4. **Accessibility**: WCAG compliant with proper contrast and ARIA labels
5. **Micro-interactions**: Subtle animations for better user feedback
6. **Dark Mode**: Optional dark theme for user preference
7. **Visual Hierarchy**: Clear information architecture with proper typography
8. **Consistent Design Language**: Unified color palette, spacing, and component design

For detailed information about our UX/UI implementation, see [UX_UI_DOCUMENTATION.md](UX_UI_DOCUMENTATION.md)

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd local-event-hub
   ```

2. Install client dependencies:
   ```bash
   cd client
   npm install
   ```

3. Install server dependencies:
   ```bash
   cd ../server
   npm install
   ```

4. Create a `.env` file in the server directory with your configuration:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```

### Development

1. Start the server:
   ```bash
   cd server
   npm run dev
   ```

2. Start the client:
   ```bash
   cd client
   npm run dev
   ```

The application will be available at:
- Client: http://localhost:3000
- Server API: http://localhost:5000

## 🛠️ Technology Stack

### Frontend
- **React** - Component-based UI library
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Declarative routing for React
- **Axios** - Promise based HTTP client

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Token implementation
- **Bcrypt.js** - Password hashing

## 📱 Key UI Components

### Event Card
A responsive card component displaying event information with:
- Featured image
- Date badge
- Category tag
- Price indicator
- Location and time information
- Attendee count with avatars
- Call-to-action button

### Search & Filter System
Advanced search functionality with:
- Text search
- Category filtering
- Date filtering
- Price filtering
- Location filtering
- Clear filters option

### Multi-step Form
User-friendly form for event creation with:
- Progress indicator
- Form validation
- Step navigation
- Image upload
- Preview functionality

## 🌙 Dark Mode Implementation

The application features a comprehensive dark mode implementation that:
- Respects system preferences by default
- Provides manual toggle option
- Maintains proper contrast ratios
- Preserves user preference across sessions

## 📈 Performance Optimizations

- **Code Splitting**: Components loaded on-demand
- **Lazy Loading**: Images and components loaded as needed
- **Skeleton Screens**: Loading placeholders for better perceived performance
- **Optimized Assets**: Compressed images and minified code

## 🧪 Testing

The application includes:
- Unit tests for critical components
- Integration tests for API endpoints
- End-to-end tests for user flows
- Accessibility testing

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email support@localeventhub.com or open an issue in the repository.

## 🙏 Acknowledgments

- [React](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vitejs.dev/)
- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/)
│   │   │   ├── Profile.jsx          # User profile page
│   │   │   ├── Login.jsx            # Login page
│   │   │   └── Register.jsx         # Register page
│   │   ├── hooks/                   # Custom React hooks
│   │   ├── services/                # API services
│   │   ├── utils/                   # Utility functions
│   │   ├── styles/                  # Global styles and Tailwind config
│   │   ├── App.jsx                  # Root component
│   │   └── main.jsx                 # Entry point
│   ├── index.html                   # HTML template
│   ├── vite.config.js               # Vite configuration
│   ├── tailwind.config.js           # Tailwind CSS configuration
│   ├── postcss.config.js            # PostCSS configuration
│   └── package.json                 # Client dependencies
│
├── server/                          # Backend (Node.js + Express)
│   ├── controllers/                 # Request handlers
│   ├── models/                     # Database models
│   ├── routes/                     # API routes
│   ├── middleware/                 # Custom middleware
│   ├── config/                     # Configuration files
│   ├── utils/                      # Utility functions
│   ├── services/                   # Business logic services
│   ├── server.js                   # Entry point
│   └── package.json                # Server dependencies
│
├── README.md                       # Project overview
├── UX_UI_DOCUMENTATION.md          # UX/UI design documentation
├── PROJECT_STRUCTURE.md            # Detailed project structure
└── package.json                    # Root package.json with workspace scripts
```

## 🎨 UX/UI Design Principles

1. **Mobile-First Approach**: Fully responsive design that works on all devices
2. **Intuitive Navigation**: Clear navigation with breadcrumbs and consistent layout
3. **Fast Loading**: Optimized images and lazy loading for better performance
4. **Accessibility**: WCAG compliant with proper contrast and ARIA labels
5. **Micro-interactions**: Subtle animations for better user feedback
6. **Dark Mode**: Optional dark theme for user preference
7. **Visual Hierarchy**: Clear information architecture with proper typography
8. **Consistent Design Language**: Unified color palette, spacing, and component design

For detailed information about our UX/UI implementation, see [UX_UI_DOCUMENTATION.md](UX_UI_DOCUMENTATION.md)

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd local-event-hub
   ```

2. Install client dependencies:
   ```bash
   cd client
   npm install
   ```

3. Install server dependencies:
   ```bash
   cd ../server
   npm install
   ```

4. Create a `.env` file in the server directory with your configuration:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```

### Development

1. Start the server:
   ```bash
   cd server
   npm run dev
   ```

2. Start the client:
   ```bash
   cd client
   npm run dev
   ```

The application will be available at:
- Client: http://localhost:3000
- Server API: http://localhost:5000

## 🛠️ Technology Stack

### Frontend
- **React** - Component-based UI library
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Declarative routing for React
- **Axios** - Promise based HTTP client

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Token implementation
- **Bcrypt.js** - Password hashing

## 📱 Key UI Components

### Event Card
A responsive card component displaying event information with:
- Featured image
- Date badge
- Category tag
- Price indicator
- Location and time information
- Attendee count with avatars
- Call-to-action button

### Search & Filter System
Advanced search functionality with:
- Text search
- Category filtering
- Date filtering
- Price filtering
- Location filtering
- Clear filters option

### Multi-step Form
User-friendly form for event creation with:
- Progress indicator
- Form validation
- Step navigation
- Image upload
- Preview functionality

## 🌙 Dark Mode Implementation

The application features a comprehensive dark mode implementation that:
- Respects system preferences by default
- Provides manual toggle option
- Maintains proper contrast ratios
- Preserves user preference across sessions

## 📈 Performance Optimizations

- **Code Splitting**: Components loaded on-demand
- **Lazy Loading**: Images and components loaded as needed
- **Skeleton Screens**: Loading placeholders for better perceived performance
- **Optimized Assets**: Compressed images and minified code

## 🧪 Testing

The application includes:
- Unit tests for critical components
- Integration tests for API endpoints
- End-to-end tests for user flows
- Accessibility testing

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email support@localeventhub.com or open an issue in the repository.

## 🙏 Acknowledgments

- [React](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vitejs.dev/)
- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/)

# Local Event Hub Client

This directory contains the frontend code for the Local Event Hub application.

## Project Structure

```
client/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images, icons, fonts
│   ├── components/        # Reusable UI components
│   │   ├── layout/        # Layout components (Navbar, Footer, etc.)
│   │   ├── event/         # Event-related components
│   │   ├── user/          # User-related components
│   │   └── ui/            # Generic UI components
│   ├── pages/             # Page components
│   ├── hooks/             # Custom React hooks
│   ├── services/          # API services
│   ├── utils/             # Utility functions
│   ├── styles/            # Global styles and Tailwind config
│   ├── App.jsx            # Root component
│   └── main.jsx           # Entry point
├── index.html             # HTML template
├── vite.config.js         # Vite configuration
└── package.json           # Client dependencies
```
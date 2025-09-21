const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Create Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Local Event Hub API' });
});

// Event routes
app.get('/api/events', (req, res) => {
  // Mock data - in a real app this would come from a database
  const events = [
    {
      id: 1,
      title: "Summer Music Festival 2023",
      description: "Join us for the biggest music festival of the summer with top artists from around the world.",
      date: "2023-08-15",
      time: "18:00",
      location: "Central Park, New York",
      category: "Music",
      price: 45.99,
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      attendees: 1240,
      maxAttendees: 2000
    },
    {
      id: 2,
      title: "Tech Innovation Conference",
      description: "Explore the latest trends in technology and network with industry leaders.",
      date: "2023-09-10",
      time: "09:00",
      location: "Convention Center, San Francisco",
      category: "Tech",
      price: 89.99,
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      attendees: 420,
      maxAttendees: 800
    }
  ];
  
  res.json(events);
});

app.get('/api/events/:id', (req, res) => {
  const eventId = parseInt(req.params.id);
  
  // Mock data - in a real app this would come from a database
  const event = {
    id: eventId,
    title: "Summer Music Festival 2023",
    description: "Join us for the biggest music festival of the summer with top artists from around the world. This three-day event will feature performances from internationally acclaimed musicians across multiple genres including rock, pop, jazz, and electronic music. Food trucks will be available throughout the venue offering a variety of cuisines. Don't forget to bring your dancing shoes!",
    date: "2023-08-15",
    time: "18:00",
    location: "Central Park, New York",
    category: "Music",
    price: 45.99,
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    organizer: {
      name: "Music Events NYC",
      avatar: "https://ui-avatars.com/api/?name=Music+Events+NYC&background=random"
    },
    attendees: 1240,
    maxAttendees: 2000
  };
  
  res.json(event);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
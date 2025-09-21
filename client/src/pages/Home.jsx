import React, { useState, useEffect } from 'react';
import EventCard from '../components/event/EventCard';
import SearchBar from '../components/event/SearchBar';

const Home = () => {
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock data - in a real app this would come from an API
  const mockEvents = [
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
    },
    {
      id: 3,
      title: "Local Food Market",
      description: "Discover delicious local cuisine from our community's best food vendors.",
      date: "2023-07-22",
      time: "10:00",
      location: "Downtown Plaza, Portland",
      category: "Food",
      price: 0,
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      attendees: 890,
      maxAttendees: 1200
    },
    {
      id: 4,
      title: "Art & Wine Evening",
      description: "An elegant evening of fine art and premium wines in our gallery space.",
      date: "2023-08-05",
      time: "19:30",
      location: "Modern Art Gallery, Chicago",
      category: "Art",
      price: 25.00,
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      attendees: 150,
      maxAttendees: 200
    },
    {
      id: 5,
      title: "Community Yoga in the Park",
      description: "Start your weekend with a peaceful yoga session in the heart of the city.",
      date: "2023-07-29",
      time: "08:00",
      location: "Riverside Park, Seattle",
      category: "Health",
      price: 0,
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      attendees: 75,
      maxAttendees: 100
    },
    {
      id: 6,
      title: "Startup Pitch Night",
      description: "Watch innovative startups pitch their ideas to potential investors.",
      date: "2023-08-18",
      time: "18:30",
      location: "Innovation Hub, Austin",
      category: "Business",
      price: 15.00,
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      attendees: 210,
      maxAttendees: 300
    }
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setFeaturedEvents(mockEvents.slice(0, 3));
      setUpcomingEvents(mockEvents.slice(3));
      setLoading(false);
    }, 800);
  }, []);

  const handleSearch = (query) => {
    console.log('Search query:', query);
    // In a real app, this would trigger an API call to search events
  };

  const handleFilter = (filters) => {
    console.log('Filters applied:', filters);
    // In a real app, this would trigger an API call to filter events
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-indigo-600 to-purple-700 rounded-2xl overflow-hidden mb-12">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Discover Amazing Local Events
            </h1>
            <p className="mt-6 text-xl text-indigo-100 max-w-2xl">
              Find, create, and join events happening in your community. Connect with people who share your interests.
            </p>
            <div className="mt-10">
              <a
                href="/events"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-indigo-700 bg-white hover:bg-indigo-50 transition-colors duration-200"
              >
                Explore Events
                <svg xmlns="http://www.w3.org/2000/svg" className="ml-2 -mr-1 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
              <a
                href="/create-event"
                className="ml-4 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-800 bg-opacity-60 hover:bg-opacity-80 transition-colors duration-200"
              >
                Create Event
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <SearchBar onSearch={handleSearch} onFilter={handleFilter} />

      {/* Featured Events */}
      <section className="mb-16">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Featured Events
          </h2>
          <a href="/events" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium">
            View all
          </a>
        </div>
        
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden animate-pulse">
                <div className="h-48 bg-gray-200 dark:bg-gray-700"></div>
                <div className="p-5">
                  <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
                  <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>

      {/* Categories */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Browse by Category
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Music', icon: '🎵', count: 24 },
            { name: 'Tech', icon: '💻', count: 18 },
            { name: 'Food', icon: '🍔', count: 32 },
            { name: 'Art', icon: '🎨', count: 15 },
            { name: 'Sports', icon: '⚽', count: 21 },
            { name: 'Business', icon: '💼', count: 19 },
            { name: 'Health', icon: '💪', count: 14 },
            { name: 'Education', icon: '📚', count: 12 }
          ].map((category) => (
            <a
              key={category.name}
              href={`/events?category=${category.name.toLowerCase()}`}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 text-center hover:shadow-md transition-shadow duration-200"
            >
              <div className="text-3xl mb-3">{category.icon}</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                {category.name}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {category.count} events
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="mb-16">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Upcoming Events
          </h2>
          <a href="/events" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium">
            View all
          </a>
        </div>
        
        {loading ? (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden animate-pulse">
            <div className="h-64 bg-gray-200 dark:bg-gray-700"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>

      {/* Call to Action */}
      <section className="bg-indigo-50 dark:bg-indigo-900 rounded-2xl p-8 md:p-12 mb-16">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Are you an event organizer?
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
            Create and manage your events with our powerful platform. Reach more people and sell tickets seamlessly.
          </p>
          <a
            href="/create-event"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition-colors duration-200"
          >
            Create Your Event
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
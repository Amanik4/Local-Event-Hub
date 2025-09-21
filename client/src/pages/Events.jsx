import React, { useState, useEffect } from 'react';
import EventCard from '../components/event/EventCard';
import SearchBar from '../components/event/SearchBar';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('date');
  const eventsPerPage = 6;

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
    },
    {
      id: 7,
      title: "Photography Workshop",
      description: "Learn professional photography techniques from award-winning photographers.",
      date: "2023-08-12",
      time: "14:00",
      location: "City Arts Center, Boston",
      category: "Art",
      price: 35.00,
      image: "https://images.unsplash.com/photo-1542903660-eedba2cda473?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      attendees: 42,
      maxAttendees: 50
    },
    {
      id: 8,
      title: "Blockchain & Cryptocurrency Summit",
      description: "Deep dive into the future of digital currencies and decentralized finance.",
      date: "2023-09-05",
      time: "09:30",
      location: "Tech Conference Center, Miami",
      category: "Tech",
      price: 129.99,
      image: "https://images.unsplash.com/photo-1620336655052-b57986f5a26a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      attendees: 180,
      maxAttendees: 250
    }
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setEvents(mockEvents);
      setFilteredEvents(mockEvents);
      setLoading(false);
    }, 800);
  }, []);

  const handleSearch = (query) => {
    if (!query) {
      setFilteredEvents(events);
      return;
    }
    
    const filtered = events.filter(event => 
      event.title.toLowerCase().includes(query.toLowerCase()) ||
      event.description.toLowerCase().includes(query.toLowerCase()) ||
      event.location.toLowerCase().includes(query.toLowerCase())
    );
    
    setFilteredEvents(filtered);
    setCurrentPage(1);
  };

  const handleFilter = (filters) => {
    let filtered = [...events];
    
    // Apply category filter
    if (filters.category) {
      filtered = filtered.filter(event => 
        event.category.toLowerCase() === filters.category.toLowerCase()
      );
    }
    
    // Apply location filter
    if (filters.location) {
      filtered = filtered.filter(event => 
        event.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }
    
    // Apply price filter
    if (filters.price) {
      switch (filters.price) {
        case 'free':
          filtered = filtered.filter(event => event.price === 0);
          break;
        case 'paid':
          filtered = filtered.filter(event => event.price > 0);
          break;
        case 'under_20':
          filtered = filtered.filter(event => event.price > 0 && event.price < 20);
          break;
        case 'under_50':
          filtered = filtered.filter(event => event.price > 0 && event.price < 50);
          break;
        default:
          break;
      }
    }
    
    setFilteredEvents(filtered);
    setCurrentPage(1);
  };

  const handleSort = (sortOption) => {
    setSortBy(sortOption);
    let sorted = [...filteredEvents];
    
    switch (sortOption) {
      case 'date':
        sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
        break;
      case 'popularity':
        sorted.sort((a, b) => b.attendees - a.attendees);
        break;
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }
    
    setFilteredEvents(sorted);
  };

  // Pagination
  const indexOfLastEvent = currentPage * eventsPerPage;
  const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
  const currentEvents = filteredEvents.slice(indexOfFirstEvent, indexOfLastEvent);
  const totalPages = Math.ceil(filteredEvents.length / eventsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Discover Events
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Find amazing events happening near you
        </p>
      </div>

      {/* Search and Filters */}
      <SearchBar onSearch={handleSearch} onFilter={handleFilter} />

      {/* Results Info and Sorting */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div className="mb-4 md:mb-0">
          <p className="text-gray-700 dark:text-gray-300">
            Showing <span className="font-medium">{filteredEvents.length}</span> events
          </p>
        </div>
        
        <div className="flex items-center">
          <span className="mr-2 text-gray-700 dark:text-gray-300">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => handleSort(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="date">Date</option>
            <option value="popularity">Popularity</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Events Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((item) => (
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
      ) : filteredEvents.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-12 text-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            No events found
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Try adjusting your search or filter criteria
          </p>
          <button
            onClick={() => {
              setFilteredEvents(events);
              setCurrentPage(1);
            }}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors duration-200"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {currentEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          
          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-8">
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                <button
                  onClick={() => paginate(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className={`relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm font-medium ${
                    currentPage === 1 
                      ? 'text-gray-300 dark:text-gray-500 cursor-not-allowed' 
                      : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-600'
                  }`}
                >
                  <span className="sr-only">Previous</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
                
                {[...Array(totalPages)].map((_, index) => {
                  const pageNumber = index + 1;
                  return (
                    <button
                      key={pageNumber}
                      onClick={() => paginate(pageNumber)}
                      className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                        currentPage === pageNumber
                          ? 'z-10 bg-indigo-50 dark:bg-indigo-900 border-indigo-500 dark:border-indigo-500 text-indigo-600 dark:text-indigo-300'
                          : 'bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-600'
                      }`}
                    >
                      {pageNumber}
                    </button>
                  );
                })}
                
                <button
                  onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className={`relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm font-medium ${
                    currentPage === totalPages 
                      ? 'text-gray-300 dark:text-gray-500 cursor-not-allowed' 
                      : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-600'
                  }`}
                >
                  <span className="sr-only">Next</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
              </nav>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Events;
import { Event } from '@/types/events';

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'AI & Machine Learning Workshop',
    description: 'Learn the fundamentals of AI and machine learning with hands-on coding exercises and real-world applications.',
    date: '2024-02-15',
    time: '09:00',
    location: 'TechHub Conference Center, Room A1',
    category: 'workshop',
    capacity: 50,
    registeredCount: 32,
    price: 299,
    image: '/placeholder.svg',
    featured: true,
    status: 'published',
    tags: ['AI', 'Machine Learning', 'Python', 'Data Science'],
    organizer: {
      name: 'Dr. Sarah Mitchell',
      email: 'sarah@techsolutions.com',
      company: 'TechSolutions Inc.'
    },
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-15T14:30:00Z'
  },
  {
    id: '2',
    title: 'Cybersecurity Best Practices Webinar',
    description: 'Essential cybersecurity practices every business should implement to protect against modern threats.',
    date: '2024-02-20',
    time: '14:00',
    location: 'Online Event',
    category: 'webinar',
    capacity: 200,
    registeredCount: 156,
    price: 0,
    image: '/placeholder.svg',
    featured: false,
    status: 'published',
    tags: ['Cybersecurity', 'Security', 'Business Protection'],
    organizer: {
      name: 'Mark Rodriguez',
      email: 'mark@techsolutions.com',
      company: 'TechSolutions Inc.'
    },
    createdAt: '2024-01-12T09:00:00Z',
    updatedAt: '2024-01-18T16:45:00Z'
  },
  {
    id: '3',
    title: 'Cloud Migration Strategies Conference',
    description: 'Comprehensive guide to successfully migrating your infrastructure to the cloud with minimal downtime.',
    date: '2024-03-01',
    time: '08:30',
    location: 'Grand Convention Center, Hall B',
    category: 'conference',
    capacity: 300,
    registeredCount: 89,
    price: 499,
    image: '/placeholder.svg',
    featured: true,
    status: 'published',
    tags: ['Cloud Computing', 'AWS', 'Migration', 'DevOps'],
    organizer: {
      name: 'Jennifer Wong',
      email: 'jennifer@techsolutions.com',
      company: 'TechSolutions Inc.'
    },
    createdAt: '2024-01-08T11:30:00Z',
    updatedAt: '2024-01-20T13:15:00Z'
  },
  {
    id: '4',
    title: 'Tech Startup Networking Event',
    description: 'Connect with fellow entrepreneurs, investors, and tech professionals in our monthly networking event.',
    date: '2024-02-25',
    time: '18:00',
    location: 'Innovation Hub, Rooftop Lounge',
    category: 'networking',
    capacity: 100,
    registeredCount: 78,
    price: 50,
    image: '/placeholder.svg',
    featured: false,
    status: 'published',
    tags: ['Networking', 'Startups', 'Entrepreneurship', 'Investment'],
    organizer: {
      name: 'David Thompson',
      email: 'david@techsolutions.com',
      company: 'TechSolutions Inc.'
    },
    createdAt: '2024-01-05T15:20:00Z',
    updatedAt: '2024-01-22T10:30:00Z'
  },
  {
    id: '5',
    title: 'React & Next.js Development Training',
    description: 'Intensive 3-day training course covering modern React development with Next.js framework.',
    date: '2024-03-10',
    time: '09:00',
    location: 'TechHub Training Center, Lab 1',
    category: 'training',
    capacity: 25,
    registeredCount: 18,
    price: 799,
    image: '/placeholder.svg',
    featured: false,
    status: 'published',
    tags: ['React', 'Next.js', 'JavaScript', 'Web Development'],
    organizer: {
      name: 'Emma Johnson',
      email: 'emma@techsolutions.com',
      company: 'TechSolutions Inc.'
    },
    createdAt: '2024-01-03T12:00:00Z',
    updatedAt: '2024-01-25T09:45:00Z'
  }
];
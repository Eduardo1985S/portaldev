
import { Resource, User } from './types';

export const MOCK_RESOURCES: Resource[] = [
  {
    id: '1',
    title: 'Mastering React Server Components',
    description: 'Deep dive into the architecture of RSC, streaming, and data fetching patterns in modern Next.js applications.',
    category: 'Frontend',
    type: 'Course',
    level: 'Intermediate',
    duration: '8 Hours',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800',
    price: '$49.00',
    isFree: false,
    author: {
      name: 'Alex Rivers',
      avatar: 'https://i.pravatar.cc/150?u=alex',
      role: 'Senior Staff Engineer'
    },
    stats: { rating: '4.9', lessons: 24, reviews: 120 }
  },
  {
    id: '2',
    title: 'TS Generics: Beyond the Basics',
    description: 'Learn how to build type-safe libraries using advanced generic patterns and conditional types.',
    category: 'Frontend',
    type: 'Article',
    level: 'Advanced',
    duration: '12 Min Read',
    thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=800',
    isFree: true,
    author: {
      name: 'Jane Doe',
      avatar: 'https://i.pravatar.cc/150?u=jane',
      role: 'OSS Maintainer'
    },
    stats: { views: '1.2k' }
  },
  {
    id: '3',
    title: 'Postman vs Insomnia 2024',
    description: 'A comprehensive comparison of the two leading API testing tools for individual developers and teams.',
    category: 'Backend',
    type: 'Tool',
    level: 'Beginner',
    duration: 'Interactive',
    thumbnail: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=800',
    isFree: true,
    author: {
      name: 'Mark Chen',
      avatar: 'https://i.pravatar.cc/150?u=mark',
      role: 'Lead Architect'
    },
    stats: { rating: '4.8', reviews: 242 }
  },
  {
    id: '4',
    title: 'Scaling Node.js Beyond 1M Connections',
    description: 'A practical guide to event-loop optimization, cluster modules, and handling memory pressure.',
    category: 'Backend',
    type: 'Article',
    level: 'Advanced',
    duration: '15 Min Read',
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800',
    isFree: true,
    author: {
      name: 'Sam Wilson',
      avatar: 'https://i.pravatar.cc/150?u=sam',
      role: 'Backend Guru'
    },
    stats: { views: '4.5k' }
  }
];

export const MOCK_USER: User = {
  name: 'Alex Dev',
  role: 'Senior Architect',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOnXelyP4gZnplFv0-etq3KSuMDISFd21FjbyxVPXVFFaGt7yIYQMG3tNrxrCqlQABGmcd_HPEoOhVYDk77FJZXY5r_XtBQMRQefaK6LzPF4QDa2ZSKciT-dc8C--NdF-urJOhqdsk7LBtIQU0HqkH6ZddY35koGieAyzDJJgpZh5LRa6knOv3LyCx5XP-RWYVUx8i9eYgrxW1ph3ELYDrgZap0UPWhDqIt1HDQgmWDSGpikqmGvpC8juOXIRLCBP4VlLWTW9H3RA-',
  xp: '12,450 XP',
  isPro: true,
  stats: {
    hoursLearned: '124h',
    bookmarkedCount: 42,
    coursesCompleted: 8
  },
  proficiency: [
    { name: 'TypeScript', level: 'Advanced', percentage: 85, color: 'bg-accent-blue' },
    { name: 'GoLang', level: 'Intermediate', percentage: 60, color: 'bg-emerald-400' },
    { name: 'AWS / Cloud', level: 'Expert', percentage: 92, color: 'bg-amber-500' }
  ]
};

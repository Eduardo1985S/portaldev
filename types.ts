
export interface Resource {
  id: string;
  title: string;
  description: string;
  category: 'Frontend' | 'Backend' | 'Cloud' | 'Security';
  type: 'Material' | 'Video' | 'Lab';
  level: 'Iniciante' | 'Intermediário' | 'Avançado';
  duration: string;
  thumbnail: string;
  isFree: boolean;
  price?: string;
  stats?: {
    lessons: number;
  };
  author: {
    name: string;
    avatar: string;
    role: string;
  };
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  image: string;
  source?: string;
}

export interface ForumTopic {
  id: string;
  title: string;
  author: string;
  authorAvatar: string;
  category: string;
  replies: number;
  views: number;
  lastActivity: string;
  isSolved: boolean;
}

export interface SocialPost {
  id: string;
  author: string;
  avatar: string;
  image: string;
  caption: string;
  likes: number;
  comments: number;
  timeAgo: string;
}

export interface User {
  name: string;
  role: string;
  avatar: string;
  xp: string;
  stats: {
    hoursLearned: string;
    bookmarkedCount: number;
    modulesCompleted: number;
  };
  proficiency: {
    name: string;
    level: string;
    percentage: number;
    color: string;
  }[];
}

export interface CurriculumSubject {
  id: string; // Adicionado ID para rotas
  name: string;
  description?: string;
  syllabus?: string[];
  hours: {
    t1?: number;
    t2?: number;
    t3?: number;
    t4?: number;
    total: number;
  };
}

export interface CurriculumModule {
  name: string;
  subjects: CurriculumSubject[];
}

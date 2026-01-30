
export interface Resource {
  id: string;
  title: string;
  description: string;
  category: 'Frontend' | 'Backend' | 'Cloud' | 'Security';
  type: 'Course' | 'Article' | 'Tool';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  thumbnail: string;
  price?: string;
  isFree: boolean;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  stats: {
    views?: string;
    rating?: string;
    reviews?: number;
    lessons?: number;
  };
}

export interface User {
  name: string;
  role: string;
  avatar: string;
  xp: string;
  isPro: boolean;
  stats: {
    hoursLearned: string;
    bookmarkedCount: number;
    coursesCompleted: number;
  };
  proficiency: {
    name: string;
    level: string;
    percentage: number;
    color: string;
  }[];
}

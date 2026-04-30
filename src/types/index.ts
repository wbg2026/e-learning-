// Course types
export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
  completed: boolean;
}

export interface Quiz {
  id: string;
  title: string;
  questions: Question[];
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  thumbnail: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  lessons: Lesson[];
  quizzes: Quiz[];
  enrolled: number;
  rating: number;
}

// User types
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher';
  avatar: string;
  enrolledCourses: string[];
  completedLessons: string[];
}

// Progress types
export interface Progress {
  courseId: string;
  lessonId: string;
  completed: boolean;
  watchedDuration: number;
  lastWatched: Date;
}
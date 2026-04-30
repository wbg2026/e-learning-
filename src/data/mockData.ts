import { Course, User } from '@/types';

export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Complete Web Development Bootcamp',
    description: 'Learn HTML, CSS, JavaScript, React, Node.js and more. Build real-world projects from scratch.',
    instructor: 'Sarah Johnson',
    thumbnail: '/courses/web-dev.jpg',
    category: 'Web Development',
    level: 'Beginner',
    duration: '48 hours',
    enrolled: 12500,
    rating: 4.8,
    lessons: [
      { id: '1-1', title: 'Introduction to Web Development', duration: '15:00', videoUrl: '', completed: false },
      { id: '1-2', title: 'HTML Fundamentals', duration: '45:00', videoUrl: '', completed: false },
      { id: '1-3', title: 'CSS Styling Basics', duration: '30:00', videoUrl: '', completed: false },
      { id: '1-4', title: 'JavaScript Essentials', duration: '60:00', videoUrl: '', completed: false },
      { id: '1-5', title: 'Building Your First Website', duration: '45:00', videoUrl: '', completed: false },
    ],
    quizzes: [
      {
        id: 'q1',
        title: 'HTML & CSS Quiz',
        questions: [
          { id: 'q1-1', text: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlinks Text Mark Language'], correctAnswer: 0 },
          { id: 'q1-2', text: 'Which tag is used for the largest heading?', options: ['<heading>', '<h6>', '<h1>', '<head>'], correctAnswer: 2 },
        ]
      }
    ]
  },
  {
    id: '2',
    title: 'Python for Data Science',
    description: 'Master Python programming and data analysis. Learn pandas, numpy, and visualization libraries.',
    instructor: 'Michael Chen',
    thumbnail: '/courses/python.jpg',
    category: 'Data Science',
    level: 'Intermediate',
    duration: '36 hours',
    enrolled: 8900,
    rating: 4.9,
    lessons: [
      { id: '2-1', title: 'Python Basics Review', duration: '20:00', videoUrl: '', completed: false },
      { id: '2-2', title: 'Introduction to NumPy', duration: '40:00', videoUrl: '', completed: false },
      { id: '2-3', title: 'Data Manipulation with Pandas', duration: '55:00', videoUrl: '', completed: false },
      { id: '2-4', title: 'Data Visualization with Matplotlib', duration: '45:00', videoUrl: '', completed: false },
    ],
    quizzes: []
  },
  {
    id: '3',
    title: 'UI/UX Design Masterclass',
    description: 'Learn professional UI/UX design principles. Master Figma, create stunning user interfaces.',
    instructor: 'Emily Davis',
    thumbnail: '/courses/design.jpg',
    category: 'Design',
    level: 'Beginner',
    duration: '28 hours',
    enrolled: 5600,
    rating: 4.7,
    lessons: [
      { id: '3-1', title: 'Introduction to UI/UX', duration: '18:00', videoUrl: '', completed: false },
      { id: '3-2', title: 'Design Principles', duration: '35:00', videoUrl: '', completed: false },
      { id: '3-3', title: 'Figma Basics', duration: '40:00', videoUrl: '', completed: false },
      { id: '3-4', title: 'Creating Wireframes', duration: '30:00', videoUrl: '', completed: false },
    ],
    quizzes: []
  },
  {
    id: '4',
    title: 'Mobile App Development with React Native',
    description: 'Build cross-platform mobile apps for iOS and Android using React Native and Expo.',
    instructor: 'Alex Thompson',
    thumbnail: '/courses/mobile.jpg',
    category: 'Mobile Development',
    level: 'Intermediate',
    duration: '42 hours',
    enrolled: 7200,
    rating: 4.6,
    lessons: [
      { id: '4-1', title: 'React Native Setup', duration: '25:00', videoUrl: '', completed: false },
      { id: '4-2', title: 'Components and Props', duration: '35:00', videoUrl: '', completed: false },
      { id: '4-3', title: 'Navigation & State', duration: '50:00', videoUrl: '', completed: false },
    ],
    quizzes: []
  },
  {
    id: '5',
    title: 'Cloud Computing with AWS',
    description: 'Master Amazon Web Services. Learn EC2, S3, Lambda, and deploy scalable applications.',
    instructor: 'James Wilson',
    thumbnail: '/courses/cloud.jpg',
    category: 'Cloud Computing',
    level: 'Advanced',
    duration: '32 hours',
    enrolled: 4100,
    rating: 4.8,
    lessons: [
      { id: '5-1', title: 'AWS Introduction', duration: '20:00', videoUrl: '', completed: false },
      { id: '5-2', title: 'EC2 and Compute Services', duration: '45:00', videoUrl: '', completed: false },
      { id: '5-3', title: 'Storage Solutions (S3)', duration: '40:00', videoUrl: '', completed: false },
    ],
    quizzes: []
  },
  {
    id: '6',
    title: 'Machine Learning Fundamentals',
    description: 'Understand core ML algorithms. Build predictive models with scikit-learn and TensorFlow.',
    instructor: 'Lisa Anderson',
    thumbnail: '/courses/ml.jpg',
    category: 'Artificial Intelligence',
    level: 'Advanced',
    duration: '52 hours',
    enrolled: 9300,
    rating: 4.9,
    lessons: [
      { id: '6-1', title: 'Introduction to ML', duration: '22:00', videoUrl: '', completed: false },
      { id: '6-2', title: 'Supervised Learning', duration: '55:00', videoUrl: '', completed: false },
      { id: '6-3', title: 'Unsupervised Learning', duration: '45:00', videoUrl: '', completed: false },
      { id: '6-4', title: 'Neural Networks', duration: '60:00', videoUrl: '', completed: false },
    ],
    quizzes: []
  }
];

export const mockUser: User = {
  id: 'user-1',
  name: 'John Doe',
  email: 'john@example.com',
  role: 'student',
  avatar: '/avatars/user.jpg',
  enrolledCourses: ['1', '2'],
  completedLessons: ['1-1', '1-2']
};

export const categories = [
  'All',
  'Web Development',
  'Data Science',
  'Design',
  'Mobile Development',
  'Cloud Computing',
  'Artificial Intelligence'
];
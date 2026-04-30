# LearnHub - E-Learning Platform

A modern e-learning platform built with Next.js, TypeScript, and Tailwind CSS. LearnHub enables students to browse courses, track progress, and complete lessons with quizzes.

![Next.js](https://img.shields.io/badge/Next.js-16.2-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38bdf8)

---

## Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Getting Started](#getting-started)
5. [Running the Application](#running-the-application)
6. [Pages Overview](#pages-overview)
7. [Data Models](#data-models)
8. [Customization](#customization)
9. [Deployment](#deployment)

---

## Features

- **Course Catalog** - Browse and filter courses by category and level
- **Course Details** - View lessons, quizzes, and progress for each course
- **Progress Tracking** - Mark lessons complete, track overall progress
- **My Learning Dashboard** - View enrolled courses with progress tabs
- **Responsive Design** - Works on mobile, tablet, and desktop
- **Search & Filter** - Find courses by name, category, or difficulty level

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 16 | React framework with App Router |
| TypeScript | Type-safe JavaScript |
| Tailwind CSS | Utility-first styling |
| React 19 | UI library |

---

## Project Structure

```
e-learning/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx          # Root layout with Navbar/Footer
│   │   ├── page.tsx            # Home page
│   │   ├── courses/            # Courses pages
│   │   │   ├── page.tsx        # Course catalog
│   │   │   └── [id]/           # Dynamic course detail
│   │   │       └── page.tsx
│   │   └── my-learning/        # User's learning dashboard
│   │       └── page.tsx
│   ├── components/             # Reusable UI components
│   │   ├── Navbar.tsx          # Navigation bar
│   │   ├── Footer.tsx          # Footer component
│   │   └── CourseCard.tsx      # Course card component
│   ├── data/                   # Mock data
│   │   └── mockData.ts         # Sample courses & user data
│   └── types/                  # TypeScript interfaces
│       └── index.ts            # Type definitions
├── public/                     # Static assets
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript config
├── next.config.ts              # Next.js config
└── tailwind.config.ts          # Tailwind config
```

---

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

```bash
# Navigate to the project directory
cd e-learning

# Install dependencies
npm install

# Start development server
npm run dev
```

---

## Running the Application

### Development Mode

```bash
npm run dev
```

Opens http://localhost:3000

### Production Build

```bash
# Build the application
npm run build

# Start production server
npm start
```

### Linting

```bash
npm run lint
```

---

## Pages Overview

### 1. Home Page (`/`)

- Hero section with CTA buttons
- Statistics (students, courses, instructors)
- Category browsing cards
- Featured courses grid
- "Why Choose LearnHub" benefits
- Call-to-action section

### 2. Courses Page (`/courses`)

- Search input for course names
- Category dropdown filter
- Level dropdown filter (Beginner/Intermediate/Advanced)
- Results count display
- Course cards grid
- "Clear filters" option

### 3. Course Detail Page (`/courses/[id]`)

- Course header with progress card
- Lessons list with completion checkboxes
- Quiz section (if available)
- Sidebar with course details
- Mark complete functionality

### 4. My Learning Page (`/my-learning`)

- Tab navigation (In Progress / Completed)
- Enrolled courses list
- Progress bars for each course
- Statistics summary (courses in progress, completed, lessons)

---

## Data Models

### Course

```typescript
interface Course {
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
```

### Lesson

```typescript
interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
  completed: boolean;
}
```

### User

```typescript
interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher';
  avatar: string;
  enrolledCourses: string[];
  completedLessons: string[];
}
```

---

## Customization

### Adding New Courses

Edit `src/data/mockData.ts`:

```typescript
export const mockCourses: Course[] = [
  {
    id: '7',
    title: 'New Course Title',
    description: 'Course description',
    // ... add remaining fields
  },
  // ... existing courses
];
```

### Adding New Categories

Update the `categories` array in `src/data/mockData.ts`.

### Styling

- Global styles: `src/app/globals.css`
- Component styles: Use Tailwind classes directly in components

---

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms

Build command: `npm run build`
Output directory: `.next`
Start command: `npm start`

---

## License

MIT

---

## Support

For issues or questions, contact: support@learnhub.com

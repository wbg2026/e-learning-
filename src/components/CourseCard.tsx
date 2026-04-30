import Link from 'next/link';
import { Course } from '@/types';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const levelColors = {
    Beginner: 'bg-green-100 text-green-800',
    Intermediate: 'bg-yellow-100 text-yellow-800',
    Advanced: 'bg-red-100 text-red-800'
  };

  return (
    <Link href={`/courses/${course.id}`} className="block group">
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-1">
        <div className="h-40 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
          <span className="text-6xl text-white opacity-50">📚</span>
        </div>
        <div className="p-5">
          <div className="flex items-center justify-between mb-2">
            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${levelColors[course.level]}`}>
              {course.level}
            </span>
            <span className="text-sm text-gray-500">{course.category}</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition">
            {course.title}
          </h3>
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{course.description}</p>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
              </svg>
              {course.instructor}
            </span>
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {course.rating}
            </span>
          </div>
          <div className="mt-3 pt-3 border-t flex items-center justify-between text-sm">
            <span className="text-gray-500">{course.duration}</span>
            <span className="text-indigo-600 font-medium group-hover:text-indigo-700">
              View Course →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
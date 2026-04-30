'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import { mockCourses } from '@/data/mockData';
import { Course, Lesson } from '@/types';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function CourseDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  const course: Course | undefined = mockCourses.find((c) => c.id === id);

  if (!course) {
    return (
      <div className="flex flex-col flex-1 items-center justify-center py-20">
        <h1 className="text-2xl font-bold mb-4">Course Not Found</h1>
        <Link href="/courses" className="text-indigo-600 hover:text-indigo-700">
          Back to Courses
        </Link>
      </div>
    );
  }

  const completedCount = completedLessons.length;
  const progress = course.lessons.length > 0 ? (completedCount / course.lessons.length) * 100 : 0;

  const handleMarkComplete = (lessonId: string) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons([...completedLessons, lessonId]);
    }
  };

  const levelColors = {
    Beginner: 'bg-green-100 text-green-800',
    Intermediate: 'bg-yellow-100 text-yellow-800',
    Advanced: 'bg-red-100 text-red-800'
  };

  return (
    <div className="flex flex-col flex-1">
      {/* Course Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/courses" className="text-indigo-200 hover:text-white mb-4 inline-block">
            ← Back to Courses
          </Link>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 ${levelColors[course.level]}`}>
                {course.level}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-lg text-indigo-100 mb-6">{course.description}</p>
              <div className="flex flex-wrap gap-6 text-sm">
                <span>👤 {course.instructor}</span>
                <span>⏱️ {course.duration}</span>
                <span>📚 {course.lessons.length} Lessons</span>
                <span>⭐ {course.rating} ({course.enrolled.toLocaleString()} students)</span>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-4">Your Progress</h3>
              <div className="w-full bg-white/20 rounded-full h-3 mb-4">
                <div
                  className="bg-white rounded-full h-3 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-sm">{completedCount} of {course.lessons.length} lessons completed</p>
              <button className="w-full mt-6 bg-white text-indigo-600 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition">
                Continue Learning
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Lessons List */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Course Content</h2>
            <div className="space-y-4">
              {course.lessons.map((lesson, index) => (
                <div
                  key={lesson.id}
                  className={`bg-white rounded-xl shadow-md p-4 cursor-pointer transition hover:shadow-lg ${
                    activeLesson?.id === lesson.id ? 'ring-2 ring-indigo-500' : ''
                  }`}
                  onClick={() => setActiveLesson(lesson)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                        completedLessons.includes(lesson.id)
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-200 text-gray-600'
                      }`}>
                        {completedLessons.includes(lesson.id) ? '✓' : index + 1}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{lesson.title}</h3>
                        <p className="text-sm text-gray-500">{lesson.duration}</p>
                      </div>
                    </div>
                    {!completedLessons.includes(lesson.id) && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMarkComplete(lesson.id);
                        }}
                        className="text-sm text-indigo-600 hover:text-indigo-700"
                      >
                        Mark Complete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Quizzes Section */}
            {course.quizzes.length > 0 && (
              <div className="mt-8">
                <h2 className="text-2xl font-bold mb-6">Quizzes</h2>
                <div className="space-y-4">
                  {course.quizzes.map((quiz) => (
                    <div key={quiz.id} className="bg-white rounded-xl shadow-md p-6">
                      <h3 className="text-xl font-semibold mb-2">{quiz.title}</h3>
                      <p className="text-gray-600 mb-4">{quiz.questions.length} questions</p>
                      <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition">
                        Take Quiz
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div>
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <h3 className="text-xl font-bold mb-4">Course Details</h3>
              <div className="space-y-4">
                <div>
                  <span className="text-sm text-gray-500">Category</span>
                  <p className="font-medium">{course.category}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Level</span>
                  <p className="font-medium">{course.level}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Duration</span>
                  <p className="font-medium">{course.duration}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Lessons</span>
                  <p className="font-medium">{course.lessons.length} lessons</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Instructor</span>
                  <p className="font-medium">{course.instructor}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
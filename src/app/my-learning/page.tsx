'use client';

import { useState } from 'react';
import Link from 'next/link';
import { mockCourses, mockUser } from '@/data/mockData';

export default function MyLearningPage() {
  const [activeTab, setActiveTab] = useState<'in-progress' | 'completed'>('in-progress');

  const enrolledCourses = mockCourses.filter((course) => 
    mockUser.enrolledCourses.includes(course.id)
  );

  const inProgressCourses = enrolledCourses.filter((course) => {
    // Simulate some courses as in progress
    return course.id === '1';
  });

  const completedCourses = enrolledCourses.filter((course) => {
    // Simulate some courses as completed
    return course.id === '2';
  });

  const displayCourses = activeTab === 'in-progress' ? inProgressCourses : completedCourses;

  return (
    <div className="flex flex-col flex-1 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-8">My Learning</h1>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-8">
          <button
            onClick={() => setActiveTab('in-progress')}
            className={`px-6 py-3 font-medium transition ${
              activeTab === 'in-progress'
                ? 'text-indigo-600 border-b-2 border-indigo-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            In Progress ({inProgressCourses.length})
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`px-6 py-3 font-medium transition ${
              activeTab === 'completed'
                ? 'text-indigo-600 border-b-2 border-indigo-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Completed ({completedCourses.length})
          </button>
        </div>

        {/* Course List */}
        {displayCourses.length > 0 ? (
          <div className="space-y-6">
            {displayCourses.map((course) => (
              <div key={course.id} className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="md:flex">
                  <div className="md:w-64 h-40 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                    <span className="text-5xl text-white opacity-50">📚</span>
                  </div>
                  <div className="flex-1 p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-1">
                          {course.title}
                        </h3>
                        <p className="text-sm text-gray-500">{course.instructor}</p>
                      </div>
                      <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">
                        {course.category}
                      </span>
                    </div>
                    
                    {activeTab === 'in-progress' && (
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-gray-600">Progress</span>
                          <span className="font-medium">65%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-indigo-600 rounded-full h-2" style={{ width: '65%' }} />
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>⏱️ {course.duration}</span>
                      <span>📚 {course.lessons.length} lessons</span>
                      {activeTab === 'completed' && (
                        <span className="text-green-600">✓ Completed</span>
                      )}
                    </div>

                    <div className="mt-4">
                      <Link
                        href={`/courses/${course.id}`}
                        className="inline-block bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
                      >
                        {activeTab === 'in-progress' ? 'Continue Learning' : 'View Course'}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg mb-4">
              {activeTab === 'in-progress' 
                ? "You don't have any courses in progress." 
                : "You haven't completed any courses yet."}
            </p>
            <Link href="/courses" className="text-indigo-600 hover:text-indigo-700 font-medium">
              Browse Courses →
            </Link>
          </div>
        )}

        {/* Stats Summary */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">{inProgressCourses.length}</div>
            <div className="text-gray-600">Courses In Progress</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">{completedCourses.length}</div>
            <div className="text-gray-600">Courses Completed</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">12</div>
            <div className="text-gray-600">Lessons Completed</div>
          </div>
        </div>
      </div>
    </div>
  );
}
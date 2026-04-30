export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-indigo-400 mb-4">LearnHub</h3>
            <p className="text-gray-400">
              Empowering learners worldwide with quality education and expert instructors.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-400 hover:text-white transition">Home</a></li>
              <li><a href="/courses" className="text-gray-400 hover:text-white transition">Courses</a></li>
              <li><a href="/my-learning" className="text-gray-400 hover:text-white transition">My Learning</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li><a href="/courses" className="text-gray-400 hover:text-white transition">Web Development</a></li>
              <li><a href="/courses" className="text-gray-400 hover:text-white transition">Data Science</a></li>
              <li><a href="/courses" className="text-gray-400 hover:text-white transition">Design</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>support@learnhub.com</li>
              <li>1-800-LEARN-HUB</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2026 LearnHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
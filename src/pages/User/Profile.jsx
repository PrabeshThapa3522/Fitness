import { Routes, Route, Link } from "react-router-dom";
import MyMembership from "./MyMembership";
import BookClass from "./BookClass";

const UserProfile = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-blue-700 text-white p-6 flex-shrink-0">
        <h2 className="text-2xl font-bold mb-6">User Panel</h2>
        <nav className="space-y-4">
          <Link to="profile" className="block hover:text-gray-200">
            Profile
          </Link>
          <Link to="membership" className="block hover:text-gray-200">
            My Membership
          </Link>
          <Link to="book-class" className="block hover:text-gray-200">
            Book Class
          </Link>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="flex items-center justify-between bg-white shadow px-6 py-4">
          <h1 className="text-xl font-bold">Welcome, User 👋</h1>
          <button
            onClick={() => {
              localStorage.clear();
              window.location.href = "/login";
            }}
            className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
          >
            Logout
          </button>
        </header>

        {/* Nested Routes */}
        <div className="p-6 flex-1 overflow-y-auto">
          <Routes>
            <Route
              path="profile"
              element={
                <div>
                  <h2 className="text-2xl font-bold mb-4">Profile</h2>
                  <p>Name: {localStorage.getItem("name")}</p>
                  <p>Email: {localStorage.getItem("email")}</p>
                  <p>Role: {localStorage.getItem("role")}</p>
                </div>
              }
            />
            <Route path="membership" element={<MyMembership />} />
            <Route path="book-class" element={<BookClass />} />
            <Route
              path="/"
              element={
                <div className="text-center mt-20">
                  <h2 className="text-2xl font-bold">Welcome to your Dashboard</h2>
                  <p className="text-gray-600 mt-2">
                    Use the sidebar to view your profile, membership, or book classes.
                  </p>
                </div>
              }
            />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;

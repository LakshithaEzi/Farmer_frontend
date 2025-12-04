import React from "react";
import PostList from "../posts/PostList";

const Home = () => {
  return (
    <div className="min-h-screen pt-20 pb-12 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-gray-900">
            🌾 Farmer Social Feed
          </h1>
          <p className="text-gray-600">
            Connect with farmers, share knowledge, and grow together
          </p>
        </div>

        {/* Post List */}
        <PostList />
      </div>
    </div>
  );
};

export default Home;

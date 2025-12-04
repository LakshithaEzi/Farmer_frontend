import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchMyPosts,
  selectMyPosts,
  selectPostsLoading,
} from "../redux/slices/postSlice";
import PostCard from "../posts/PostCard";
import CreatePostModal from "../posts/CreatePostModal";
import LoadingSpinner from "../common/LoadingSpinner";
import EmptyState from "../common/EmptyState";
import { FiPlus } from "react-icons/fi";
import { getMyPosts, saveMyPosts } from "../utils/storage";

const MyPosts = () => {
  const dispatch = useDispatch();
  const myPosts = useSelector(selectMyPosts);
  const loading = useSelector(selectPostsLoading);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState("all");
  const [cachedPosts, setCachedPosts] = useState([]);

  // Load posts from cache on mount
  useEffect(() => {
    const saved = getMyPosts();
    if (saved && saved.length > 0) setCachedPosts(saved);
  }, []);

  // Fetch posts from API
  useEffect(() => {
    const statusParam = filter === "all" ? undefined : filter;
    dispatch(fetchMyPosts({ status: statusParam, page: 1 }));
  }, [dispatch, filter]);

  // Save posts to cache whenever myPosts changes
  useEffect(() => {
    if (myPosts && myPosts.length > 0) {
      saveMyPosts(myPosts);
      setCachedPosts(myPosts);
    }
  }, [myPosts]);

  // Use cached posts if API is loading and we have cached data
  const displayPosts =
    loading && cachedPosts.length > 0 ? cachedPosts : myPosts;

  if (loading && cachedPosts.length === 0) {
    return <LoadingSpinner />;
  }

  // Filter posts on the frontend
  const filteredPosts =
    filter === "all"
      ? displayPosts
      : displayPosts.filter((post) => post.status === filter);

  return (
    <div className="min-h-screen pt-20 pb-12 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="mb-2 text-3xl font-bold text-gray-900">My Posts</h1>
            <p className="text-gray-600">Manage your farming posts</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center px-4 py-2 space-x-2 text-white transition bg-green-600 rounded-lg hover:bg-green-700"
          >
            <FiPlus className="w-5 h-5" />
            <span>Create Post</span>
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 bg-white rounded-lg shadow">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setFilter("all")}
              className={`px-6 py-3 font-medium ${
                filter === "all"
                  ? "text-green-600 border-b-2 border-green-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("pending")}
              className={`px-6 py-3 font-medium ${
                filter === "pending"
                  ? "text-green-600 border-b-2 border-green-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => setFilter("approved")}
              className={`px-6 py-3 font-medium ${
                filter === "approved"
                  ? "text-green-600 border-b-2 border-green-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Approved
            </button>
            <button
              onClick={() => setFilter("rejected")}
              className={`px-6 py-3 font-medium ${
                filter === "rejected"
                  ? "text-green-600 border-b-2 border-green-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Rejected
            </button>
          </div>
        </div>

        {/* Posts Grid */}
        {filteredPosts.length === 0 ? (
          <EmptyState
            icon="📝"
            title={`No ${filter === "all" ? "" : filter} posts yet`}
            message={
              filter === "all"
                ? "Create your first post to share with the community"
                : `You don't have any ${filter} posts`
            }
            action="Create Post"
            onAction={() => setIsModalOpen(true)}
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <PostCard key={post._id} post={post} showStatus={true} />
            ))}
          </div>
        )}
      </div>

      {/* Create Post Modal */}
      <CreatePostModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default MyPosts;

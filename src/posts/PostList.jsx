import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchFeed,
  fetchMyPosts,
  selectFeed,
  selectMyPosts,
  selectPostsLoading,
  selectPagination,
  setCategory,
  selectCategory,
} from "../redux/slices/postSlice";
import PostCard from "./PostCard";
import { selectCurrentUser, selectIsAdmin } from "../redux/slices/authSlice";
import { CATEGORIES } from "../utils/constants";
import LoadingSpinner from "../common/LoadingSpinner";
import EmptyState from "../common/EmptyState";

const PostList = ({ showMyPosts = false }) => {
  const dispatch = useDispatch();
  const posts = useSelector(showMyPosts ? selectMyPosts : selectFeed);
  const currentUser = useSelector(selectCurrentUser);
  const isAdmin = useSelector(selectIsAdmin);
  const loading = useSelector(selectPostsLoading);
  const pagination = useSelector(selectPagination);
  const selectedCategory = useSelector(selectCategory);

  useEffect(() => {
    // If showing my posts, fetch user's posts; otherwise fetch public feed (only approved posts)
    const categoryParam = selectedCategory === "all" ? null : selectedCategory;
    if (showMyPosts) {
      dispatch(fetchMyPosts({ page: 1, status: "all" }));
    } else {
      dispatch(
        fetchFeed({ page: 1, category: categoryParam, status: "approved" })
      );
    }
  }, [dispatch, selectedCategory, showMyPosts]);

  const handleCategoryChange = (category) => {
    dispatch(setCategory(category));
  };

  const handleLoadMore = () => {
    const categoryParam = selectedCategory === "all" ? null : selectedCategory;
    if (showMyPosts) {
      dispatch(
        fetchMyPosts({ page: pagination.currentPage + 1, status: "all" })
      );
    } else {
      dispatch(
        fetchFeed({
          page: pagination.currentPage + 1,
          category: categoryParam,
          status: "approved",
        })
      );
    }
  };

  if (loading && posts.length === 0) {
    return <LoadingSpinner />;
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Category Filter */}
      <div className="p-5 bg-white shadow rounded-xl">
        <h3 className="mb-3 text-sm font-semibold text-gray-800">
          Filter by Category
        </h3>

        <div className="flex flex-wrap gap-2">
          {/* ✅ Changed from null to 'all' */}
          <button
            onClick={() => handleCategoryChange("all")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              selectedCategory === "all"
                ? "text-white bg-green-600"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            All
          </button>

          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => handleCategoryChange(cat.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                selectedCategory === cat.value
                  ? "text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              style={
                selectedCategory === cat.value
                  ? { backgroundColor: cat.color }
                  : {}
              }
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Posts Grid */}
      {posts.length === 0 ? (
        <EmptyState
          icon="📝"
          title="No posts yet"
          message="Be the first to create a post!"
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts
              .filter((post) => {
                // Always show posts if viewing "My Posts"
                if (showMyPosts) return true;
                // For public feed only show approved posts, or show the post
                // if the current user is the author or an admin.
                if (post.status === "approved") return true;
                if (currentUser && post.author?._id === currentUser._id)
                  return true;
                if (isAdmin) return true;
                return false;
              })
              .map((post) => (
                <PostCard key={post._id} post={post} showStatus={showMyPosts} />
              ))}
          </div>

          {/* Load More */}
          {pagination.hasMore && (
            <div className="mt-6 text-center">
              <button
                onClick={handleLoadMore}
                disabled={loading}
                className={`px-8 py-3 rounded-lg text-base font-semibold text-white bg-green-600 hover:bg-green-700 transition disabled:opacity-60 disabled:cursor-not-allowed`}
              >
                {loading ? "Loading..." : "Load More Posts"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default PostList;

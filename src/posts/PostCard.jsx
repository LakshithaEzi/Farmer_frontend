import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { likePost } from "../redux/slices/postSlice";
import {
  selectIsAuthenticated,
  selectCurrentUser,
  selectIsAdmin,
} from "../redux/slices/authSlice";
import { FiHeart, FiMessageCircle, FiEye } from "react-icons/fi";
import { formatDistanceToNow } from "date-fns";
import { CATEGORIES, STATUS_COLORS } from "../utils/constants";
import { toast } from "react-toastify";

const PostCard = ({ post, showStatus = false }) => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const currentUser = useSelector(selectCurrentUser);
  const isAdmin = useSelector(selectIsAdmin);

  const category = CATEGORIES.find((cat) => cat.value === post.category);
  const isLiked = post.likes?.includes(currentUser?._id);

  // Safety: don't render posts that are not approved to users who are neither
  // the author nor admin. Allow rendering when `showStatus` is true (My Posts view).
  if (
    post.status !== "approved" &&
    !showStatus &&
    !(currentUser && post.author?._id === currentUser._id) &&
    !isAdmin
  ) {
    return null;
  }

  const handleLike = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.error("Please login to like posts");
      return;
    }

    await dispatch(likePost(post._id));
  };

  return (
    <Link to={`/posts/${post._id}`} className="block">
      <div className="overflow-hidden transition-shadow duration-300 bg-white rounded-lg shadow-md hover:shadow-xl animate-fadeIn">
        {/* Header */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 font-semibold text-white bg-green-500 rounded-full">
                {post.author?.username?.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-semibold text-gray-900">
                  {post.author?.username}
                </p>
                <p className="text-xs text-gray-500">
                  {formatDistanceToNow(new Date(post.createdAt), {
                    addSuffix: true,
                  })}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {category && (
                <span
                  className={`${category.color} text-white text-xs px-2 py-1 rounded-full`}
                >
                  {category.label}
                </span>
              )}
              {showStatus && (
                <span
                  className={`${
                    STATUS_COLORS[post.status]
                  } text-white text-xs px-2 py-1 rounded-full`}
                >
                  {post.status}
                </span>
              )}
            </div>
          </div>

          {/* Content */}
          <h3 className="mb-2 text-lg font-bold text-gray-900 line-clamp-2">
            {post.title}
          </h3>
          <p className="mb-3 text-sm text-gray-600 line-clamp-3">
            {post.content}
          </p>

          {/* Image */}
          {post.images && post.images.length > 0 && (
            <img
              src={post.images[0]}
              alt={post.title}
              className="object-cover w-full h-48 mb-3 rounded-lg"
            />
          )}

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <button
              onClick={handleLike}
              className={`flex items-center space-x-1 ${
                isLiked ? "text-red-500" : "text-gray-500"
              } hover:text-red-500 transition`}
            >
              <FiHeart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
              <span className="text-sm">{post.likes?.length || 0}</span>
            </button>

            <div className="flex items-center space-x-1 text-gray-500">
              <FiMessageCircle className="w-5 h-5" />
              <span className="text-sm">{post.commentsCount || 0}</span>
            </div>

            <div className="flex items-center space-x-1 text-gray-500">
              <FiEye className="w-5 h-5" />
              <span className="text-sm">{post.viewsCount || 0}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PostCard;

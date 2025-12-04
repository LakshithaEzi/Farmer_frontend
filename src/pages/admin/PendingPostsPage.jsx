import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPendingPosts,
  approvePost,
  rejectPost,
  selectPendingPosts,
  selectAdminLoading,
} from "../../redux/slices/adminSlice";
import PostCard from "../../posts/PostCard";
import LoadingSpinner from "../../common/LoadingSpinner";
import { toast } from "react-toastify";

const PendingPostsPage = () => {
  const dispatch = useDispatch();
  const pendingPosts = useSelector(selectPendingPosts);
  const loading = useSelector(selectAdminLoading);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    dispatch(fetchPendingPosts());
  }, [dispatch]);

  const handleModeration = async (postId, action) => {
    const moderationNote = window.prompt(
      "Enter moderation note (optional):",
      ""
    );
    if (moderationNote === null) return; // user cancelled

    try {
      setProcessing(true);
      if (action === "approve") {
        await dispatch(approvePost({ postId, moderationNote })).unwrap();
        toast.success("Post approved");
      } else {
        await dispatch(rejectPost({ postId, moderationNote })).unwrap();
        toast.success("Post rejected");
      }
    } catch (err) {
      toast.error(err || "Action failed");
    } finally {
      setProcessing(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="p-6">
      <h1 className="mb-4 text-2xl font-bold">Pending Posts</h1>

      {pendingPosts.length === 0 ? (
        <div className="text-center text-gray-600">No pending posts found.</div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pendingPosts.map((post) => (
            <div key={post._id} className="relative">
              <PostCard post={post} showStatus />

              <div className="flex items-center justify-between mt-2 space-x-2">
                <button
                  disabled={processing}
                  onClick={() => handleModeration(post._id, "approve")}
                  className="px-3 py-1 text-white bg-green-600 rounded hover:bg-green-700 disabled:opacity-50"
                >
                  Approve
                </button>

                <button
                  disabled={processing}
                  onClick={() => handleModeration(post._id, "reject")}
                  className="px-3 py-1 text-white bg-red-600 rounded hover:bg-red-700 disabled:opacity-50"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PendingPostsPage;

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createPost, selectPostsLoading } from "../redux/slices/postSlice";
import { CATEGORIES } from "../utils/constants";
import { FiX } from "react-icons/fi";
import { toast } from "react-toastify";

const CreatePostModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const loading = useSelector(selectPostsLoading);

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "general",
  });
  const [focusedInput, setFocusedInput] = useState(null);
  const [files, setFiles] = useState([]);

  const handleFilesChange = (e) => {
    const f = Array.from(e.target.files || []);
    setFiles(f);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.title.length < 5) {
      toast.error("Title must be at least 5 characters");
      return;
    }

    if (formData.content.length < 10) {
      toast.error("Content must be at least 10 characters");
      return;
    }

    try {
      // Build FormData if there are files, otherwise send JSON
      let payload = formData;
      if (files && files.length > 0) {
        const fd = new FormData();
        fd.append("title", formData.title);
        fd.append("content", formData.content);
        fd.append("category", formData.category);
        files.forEach((file) => fd.append("images", file));
        payload = fd;
      }

      // unwrap() will throw if the thunk was rejected so we can show the error
      const created = await dispatch(createPost(payload)).unwrap();
      toast.success("Post created! Awaiting admin approval.");
      setFormData({ title: "", content: "", category: "general" });
      setFiles([]);
      onClose();
      return created;
    } catch (err) {
      // err can be a string or an object depending on how rejectWithValue was used
      console.error("Create post failed:", err);
      const message =
        (err && (err.message || err.error || err.data?.message)) ||
        String(err) ||
        "Failed to create post";
      toast.error(message);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-black/50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-900">Create New Post</h3>
          <button
            className="p-1 text-gray-500 rounded hover:bg-gray-100"
            onClick={onClose}
            aria-label="Close"
          >
            <FiX size={22} />
          </button>
        </div>

        {/* Info Alert */}
        <div className="p-4 border-l-4 border-blue-400 bg-blue-50">
          <p className="text-sm text-blue-700">
            📋 Your post will be reviewed by an admin before appearing in the
            feed.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-5">
            <label
              htmlFor="title"
              className="block mb-2 text-sm font-semibold text-gray-800"
            >
              Title <span className="text-red-600">*</span>
            </label>
            <input
              id="title"
              name="title"
              type="text"
              required
              value={formData.title}
              onChange={handleChange}
              onFocus={() => setFocusedInput("title")}
              onBlur={() => setFocusedInput(null)}
              placeholder="e.g., Yellow leaves on tomato plants"
              maxLength={200}
              className={`w-full p-3 border-2 rounded-md text-sm transition outline-none ${
                focusedInput === "title"
                  ? "border-green-500"
                  : "border-gray-200"
              }`}
            />
            <div className="mt-1 text-xs text-right text-gray-500">
              {formData.title.length}/200 characters
            </div>
          </div>

          <div className="mb-5">
            <label
              htmlFor="category"
              className="block mb-2 text-sm font-semibold text-gray-800"
            >
              Category <span className="text-red-600">*</span>
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              onFocus={() => setFocusedInput("category")}
              onBlur={() => setFocusedInput(null)}
              className={`w-full p-3 border-2 rounded-md text-sm transition outline-none ${
                focusedInput === "category"
                  ? "border-green-500"
                  : "border-gray-200"
              }`}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-5">
            <label
              htmlFor="content"
              className="block mb-2 text-sm font-semibold text-gray-800"
            >
              Content <span className="text-red-600">*</span>
            </label>
            <textarea
              id="content"
              name="content"
              required
              value={formData.content}
              onChange={handleChange}
              onFocus={() => setFocusedInput("content")}
              onBlur={() => setFocusedInput(null)}
              placeholder="Describe your farming question or tip in detail..."
              maxLength={5000}
              className={`w-full p-3 border-2 rounded-md text-sm transition resize-y min-h-[150px] outline-none ${
                focusedInput === "content"
                  ? "border-green-500"
                  : "border-gray-200"
              }`}
            />
            <div className="mt-1 text-xs text-right text-gray-500">
              {formData.content.length}/5000 characters
            </div>
          </div>

          <div className="mb-5">
            <label className="block mb-2 text-sm font-semibold text-gray-800">
              Images
            </label>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFilesChange}
              className="w-full text-sm text-gray-700"
            />
            {files.length > 0 && (
              <div className="mt-2 text-xs text-gray-600">
                {files.length} file(s) selected
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className={`px-4 py-2 rounded-md text-sm font-medium text-white bg-green-600 hover:bg-green-700 disabled:opacity-60 ${
                loading ? "cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Creating..." : "Create Post"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePostModal;

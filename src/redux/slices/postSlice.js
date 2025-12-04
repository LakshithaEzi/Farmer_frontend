import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

// Async thunks
export const fetchFeed = createAsyncThunk(
  "posts/fetchFeed",
  async (
    { page = 1, category = null, status = "approved" },
    { rejectWithValue }
  ) => {
    try {
      const params = { page, limit: 10 };
      if (category && category !== "all") params.category = category;
      if (status) params.status = status;
      const response = await api.get(`/posts/feed`, { params });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch posts"
      );
    }
  }
);

export const fetchMyPosts = createAsyncThunk(
  "posts/fetchMyPosts",
  async ({ status = null, page = 1 }, { rejectWithValue }) => {
    try {
      const params = { page, limit: 10 };
      // Treat `status: 'all'` as no filter so server returns all user's posts
      if (status && status !== "all") params.status = status;
      const response = await api.get(`http://localhost:5000/api/posts/user/my-posts`, { params });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch posts"
      );
    }
  }
);

export const createPost = createAsyncThunk(
  "posts/createPost",
  async (postData, { rejectWithValue }) => {
    try {
      let config = {};
      if (typeof FormData !== "undefined" && postData instanceof FormData) {
        config = { headers: { "Content-Type": "multipart/form-data" } };
      }
      const response = await api.post(`/posts`, postData, config);
      return response.data.post;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create post"
      );
    }
  }
);

export const deletePost = createAsyncThunk(
  "posts/deletePost",
  async (postId, { rejectWithValue }) => {
    try {
      await api.delete(`/posts/${postId}`);
      return postId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete post"
      );
    }
  }
);

export const likePost = createAsyncThunk(
  "posts/likePost",
  async (postId, { rejectWithValue }) => {
    try {
      const response = await api.post(`/posts/${postId}/like`);
      return { postId, likesCount: response.data.likesCount };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to like post"
      );
    }
  }
);

// ✅ COMPLETE Initial State with all required fields
const initialState = {
  feed: [],
  myPosts: [],
  currentPost: null,
  loading: false,
  error: null,
  filters: {
    category: "all",
    status: "all",
  },
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalPosts: 0,
    hasMore: false,
  },
};

// Post Slice
const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    // ✅ Add reducer actions
    setCategory: (state, action) => {
      state.filters.category = action.payload;
    },
    setStatus: (state, action) => {
      state.filters.status = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Feed
      .addCase(fetchFeed.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFeed.fulfilled, (state, action) => {
        state.loading = false;
        state.feed = action.payload.posts || [];
        state.pagination = action.payload.pagination || initialState.pagination;
      })
      .addCase(fetchFeed.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch My Posts
      .addCase(fetchMyPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.myPosts = action.payload.posts || [];
        state.pagination = action.payload.pagination || initialState.pagination;
        console.log("📦 Posts stored in Redux:", state.myPosts);
      })
      .addCase(fetchMyPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
        console.error("❌ Fetch failed:", action.error);
      })
      // Create Post
      .addCase(createPost.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.loading = false;
        // Add new post to myPosts
        state.myPosts.unshift(action.payload);
      })
      .addCase(createPost.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Delete Post
      .addCase(deletePost.fulfilled, (state, action) => {
        state.myPosts = state.myPosts.filter(
          (post) => post._id !== action.payload
        );
        state.feed = state.feed.filter((post) => post._id !== action.payload);
      })
      // Like Post
      .addCase(likePost.fulfilled, (state, action) => {
        const { postId, likesCount } = action.payload;

        // Update in feed
        const feedPost = state.feed.find((post) => post._id === postId);
        if (feedPost) {
          feedPost.likesCount = likesCount;
        }

        // Update in myPosts
        const myPost = state.myPosts.find((post) => post._id === postId);
        if (myPost) {
          myPost.likesCount = likesCount;
        }
      });
  },
});

export const { setCategory, setStatus, clearError } = postSlice.actions;
export default postSlice.reducer;

// ✅ SAFE Selectors with default fallback values
export const selectFeed = (state) => state.posts?.feed || [];
export const selectMyPosts = (state) => state.posts?.myPosts || [];
export const selectCurrentPost = (state) => state.posts?.currentPost || null;
export const selectPostsLoading = (state) => state.posts?.loading || false;
export const selectPostsError = (state) => state.posts?.error || null;
export const selectPagination = (state) =>
  state.posts?.pagination || initialState.pagination;
export const selectCategory = (state) =>
  state.posts?.filters?.category || "all";
export const selectStatus = (state) => state.posts?.filters?.status || "all";

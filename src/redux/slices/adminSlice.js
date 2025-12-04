import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const fetchPendingPosts = createAsyncThunk(
  "admin/fetchPendingPosts",
  async (params, { rejectWithValue }) => {
    try {
      const response = await api.get(`/admin/posts/pending`, { params });
      return response.data;
    } catch (error) {
      // Prefer returning structured server error when available
      return rejectWithValue(
        error.response?.data || error.message || "Failed to fetch pending posts"
      );
    }
  }
);

export const approvePost = createAsyncThunk(
  "admin/approvePost",
  async ({ postId, moderationNote }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/admin/posts/${postId}/approve`, {
        moderationNote,
      });
      return response.data.post;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || error.message || "Failed to approve post"
      );
    }
  }
);

export const rejectPost = createAsyncThunk(
  "admin/rejectPost",
  async ({ postId, moderationNote }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/admin/posts/${postId}/reject`, {
        moderationNote,
      });
      return response.data.post;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || error.message || "Failed to reject post"
      );
    }
  }
);

export const fetchStatistics = createAsyncThunk(
  "admin/fetchStatistics",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(`/admin/statistics`);
      return response.data.statistics;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || error.message || "Failed to fetch statistics"
      );
    }
  }
);

const adminSlice = createSlice({
  name: "admin",
  initialState: {
    pendingPosts: [],
    statistics: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPendingPosts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPendingPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.pendingPosts = action.payload.posts;
      })
      .addCase(fetchPendingPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(approvePost.fulfilled, (state, action) => {
        state.pendingPosts = state.pendingPosts.filter(
          (post) => post._id !== action.payload._id
        );
      })
      .addCase(rejectPost.fulfilled, (state, action) => {
        state.pendingPosts = state.pendingPosts.filter(
          (post) => post._id !== action.payload._id
        );
      })
      .addCase(fetchStatistics.fulfilled, (state, action) => {
        state.statistics = action.payload;
      });
  },
});

export default adminSlice.reducer;

export const selectPendingPosts = (state) => state.admin.pendingPosts;
export const selectStatistics = (state) => state.admin.statistics;
export const selectAdminLoading = (state) => state.admin.loading;

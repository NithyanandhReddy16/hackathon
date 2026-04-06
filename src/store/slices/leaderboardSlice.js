import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { leaderboardApi } from "../../services/api";

const initialState = {
  items: [],
  status: "idle",
  error: null
};

export const fetchTopGroups = createAsyncThunk("leaderboard/fetchTopGroups", async () => {
  const response = await leaderboardApi.getTopGroups();
  return response.data;
});

const leaderboardSlice = createSlice({
  name: "leaderboard",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTopGroups.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchTopGroups.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchTopGroups.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  }
});

export default leaderboardSlice.reducer;

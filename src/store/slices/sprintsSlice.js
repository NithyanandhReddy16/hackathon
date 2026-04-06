import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { sprintApi } from "../../services/api";

const initialState = {
  items: [],
  selectedSprint: null,
  status: "idle",
  error: null
};

export const fetchSprints = createAsyncThunk("sprints/fetchSprints", async () => {
  const response = await sprintApi.getAll();
  return response.data;
});

export const fetchSprintById = createAsyncThunk("sprints/fetchSprintById", async (sprintId) => {
  const response = await sprintApi.getById(sprintId);
  return response.data;
});

export const createSprint = createAsyncThunk("sprints/createSprint", async (sprintData) => {
  const response = await sprintApi.create(sprintData);
  return response.data;
});

export const updateSprint = createAsyncThunk("sprints/updateSprint", async ({ sprintId, data }) => {
  const response = await sprintApi.update(sprintId, data);
  return response.data;
});

export const deleteSprint = createAsyncThunk("sprints/deleteSprint", async (sprintId) => {
  await sprintApi.remove(sprintId);
  return sprintId;
});

const sprintsSlice = createSlice({
  name: "sprints",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSprints.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchSprints.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchSprints.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(fetchSprintById.fulfilled, (state, action) => {
        state.selectedSprint = action.payload;
      })
      .addCase(createSprint.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateSprint.fulfilled, (state, action) => {
        state.items = state.items.map((sprint) =>
          String(sprint.id) === String(action.payload.id) ? action.payload : sprint
        );
      })
      .addCase(deleteSprint.fulfilled, (state, action) => {
        state.items = state.items.filter((sprint) => String(sprint.id) !== String(action.payload));
      });
  }
});

export default sprintsSlice.reducer;

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { marksApi } from "../../services/api";

const initialState = {
  items: [],
  selectedMark: null,
  status: "idle",
  error: null
};

export const fetchMarks = createAsyncThunk("marks/fetchMarks", async () => {
  const response = await marksApi.getAll();
  return response.data;
});

export const fetchMarkById = createAsyncThunk("marks/fetchMarkById", async (marksId) => {
  const response = await marksApi.getById(marksId);
  return response.data;
});

export const fetchMarksByGroup = createAsyncThunk("marks/fetchMarksByGroup", async (groupId) => {
  const response = await marksApi.getByGroup(groupId);
  return response.data;
});

export const createMark = createAsyncThunk("marks/createMark", async (markData) => {
  const response = await marksApi.create(markData);
  return response.data;
});

export const updateMark = createAsyncThunk("marks/updateMark", async ({ marksId, data }) => {
  const response = await marksApi.update(marksId, data);
  return response.data;
});

export const deleteMark = createAsyncThunk("marks/deleteMark", async (marksId) => {
  await marksApi.remove(marksId);
  return marksId;
});

const marksSlice = createSlice({
  name: "marks",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMarks.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchMarks.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchMarks.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(fetchMarksByGroup.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(fetchMarkById.fulfilled, (state, action) => {
        state.selectedMark = action.payload;
      })
      .addCase(createMark.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateMark.fulfilled, (state, action) => {
        state.items = state.items.map((mark) =>
          String(mark.id) === String(action.payload.id) ? action.payload : mark
        );
      })
      .addCase(deleteMark.fulfilled, (state, action) => {
        state.items = state.items.filter((mark) => String(mark.id) !== String(action.payload));
      });
  }
});

export default marksSlice.reducer;

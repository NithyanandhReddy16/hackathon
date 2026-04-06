import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { groupApi } from "../../services/api";

const initialState = {
  items: [],
  selectedGroup: null,
  status: "idle",
  error: null
};

export const fetchGroups = createAsyncThunk("groups/fetchGroups", async () => {
  const response = await groupApi.getAll();
  return response.data;
});

export const fetchGroupById = createAsyncThunk("groups/fetchGroupById", async (groupId) => {
  const response = await groupApi.getById(groupId);
  return response.data;
});

export const createGroup = createAsyncThunk("groups/createGroup", async (groupData) => {
  const response = await groupApi.create(groupData);
  return response.data;
});

export const updateGroup = createAsyncThunk("groups/updateGroup", async ({ groupId, data }) => {
  const response = await groupApi.update(groupId, data);
  return response.data;
});

export const deleteGroup = createAsyncThunk("groups/deleteGroup", async (groupId) => {
  await groupApi.remove(groupId);
  return groupId;
});

const groupsSlice = createSlice({
  name: "groups",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchGroups.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchGroups.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchGroups.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(fetchGroupById.fulfilled, (state, action) => {
        state.selectedGroup = action.payload;
      })
      .addCase(createGroup.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateGroup.fulfilled, (state, action) => {
        state.items = state.items.map((group) =>
          String(group.id) === String(action.payload.id) ? action.payload : group
        );
      })
      .addCase(deleteGroup.fulfilled, (state, action) => {
        state.items = state.items.filter((group) => String(group.id) !== String(action.payload));
      });
  }
});

export default groupsSlice.reducer;

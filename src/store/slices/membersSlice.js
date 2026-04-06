import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { memberApi } from "../../services/api";

const initialState = {
  items: [],
  status: "idle",
  error: null
};

export const fetchMembersByGroup = createAsyncThunk(
  "members/fetchMembersByGroup",
  async (groupId) => {
    const response = await memberApi.getByGroup(groupId);
    return response.data;
  }
);

export const createMember = createAsyncThunk("members/createMember", async (memberData) => {
  const response = await memberApi.create(memberData);
  return response.data;
});

export const updateMember = createAsyncThunk("members/updateMember", async ({ memberId, data }) => {
  const response = await memberApi.update(memberId, data);
  return response.data;
});

export const deleteMember = createAsyncThunk("members/deleteMember", async (memberId) => {
  await memberApi.remove(memberId);
  return memberId;
});

const membersSlice = createSlice({
  name: "members",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMembersByGroup.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchMembersByGroup.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchMembersByGroup.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(createMember.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateMember.fulfilled, (state, action) => {
        state.items = state.items.map((member) =>
          String(member.id) === String(action.payload.id) ? action.payload : member
        );
      })
      .addCase(deleteMember.fulfilled, (state, action) => {
        state.items = state.items.filter((member) => String(member.id) !== String(action.payload));
      });
  }
});

export default membersSlice.reducer;

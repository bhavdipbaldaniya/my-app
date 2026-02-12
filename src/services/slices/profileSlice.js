import { createSlice } from "@reduxjs/toolkit";

const profileSlice = createSlice({
  name: "profile",
  initialState: {
    user: null,
    status: "idle",
    error: null,
  },
  reducers: {
    setProfile(state, action) {
      state.user = action.payload;
      state.status = "succeeded";
      state.error = null;
    },
    setLoading(state) {
      state.status = "loading";
      state.error = null;
    },
    setError(state, action) {
      state.status = "failed";
      state.error = action.payload;
    },
    clearProfile(state) {
      state.user = null;
      state.status = "idle";
      state.error = null;
    },
  },
});

export const { setProfile, setLoading, setError, clearProfile } =
  profileSlice.actions;

export default profileSlice.reducer;

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserProfile {
  uid: number | null;
  nickname: string;
  parentEmail: string;
  avatar: any;
  progress: number;
  token?: string;
  isLoggedIn: boolean;
  isLoading: boolean;
  error?: string;
}

const initialState: UserProfile = {
  uid: null,
  nickname: "",
  parentEmail: "",
  avatar: null,
  progress: 0,
  token: undefined,
  isLoggedIn: false,
  isLoading: false,
  error: undefined,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<Partial<UserProfile>>) => {
      Object.assign(state, action.payload);
      state.isLoggedIn = true;
      state.isLoading = false;
      state.error = undefined;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    clearUser: (state) => {
      Object.assign(state, initialState);
    },
  },
});

export const { setUser, setLoading, setError, clearUser } = userSlice.actions;
export default userSlice.reducer;

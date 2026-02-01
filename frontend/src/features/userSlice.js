import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


//Register
export const registerUser = createAsyncThunk("user/register", async (data, thunkAPI) => {
  try {
    console.log(data)
    const res = await axios.post(`http://localhost:8000/user/register`, data)
    return res.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(
      error.response?.data?.massege
    );
  }
}
);

//verify-Email
export const verifyEmail = createAsyncThunk("user/verifyEmail", async (token, thunkAPI) => {
  try {
    const res = await axios.get("http://localhost:8000/user/verifyEmail", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(
      error.response?.data?.message
    );
  }
}
);

//Login
export const loginUser = createAsyncThunk("user/Login", async (data, thunkAPI) => {
  try {
    console.log(data)
    const res = await axios.post(`http://localhost:8000/user/login`, data)
    return res.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(
      error.response?.data?.massege
    );
  }
}
);

// Logout
export const logoutUser = createAsyncThunk(
  "user/logout",
  async (_, thunkAPI) => {
    try {
      const token = localStorage.getItem("accessToken");

      await axios.delete(
        "http://localhost:8000/user/logout",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Logout failed"
      );
    }
  }
);



const userSlice = createSlice({
  name: "user",
  initialState: {
    loading: false,
    error: null,
    isVerified: false,
    isLogin: false,
    user: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Verify Email
      .addCase(verifyEmail.fulfilled, (state) => {
        state.isVerified = true;
      })

      //login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isLogin = true;
        state.user = action.payload.data;

        localStorage.setItem("accessToken", action.payload.accessToken);
        localStorage.setItem("refreshToken", action.payload.refreshToken);
        localStorage.setItem("user", action.payload.data.email);
        localStorage.setItem("name", action.payload.data.userName);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //logout

      .addCase(logoutUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.loading = false;
        state.isLogin = false;
        state.user = null;

        // clear storage
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");
        localStorage.removeItem("name");
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

  },
});

export default userSlice.reducer;
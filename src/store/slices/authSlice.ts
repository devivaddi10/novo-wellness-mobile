import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

type AuthState = {
  isAuthenticated: boolean
  email?: string
}

const initialState: AuthState = {
  isAuthenticated: false,
  email: undefined,
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signIn: (state, action: PayloadAction<{ email: string }>) => {
      state.isAuthenticated = true
      state.email = action.payload.email
    },
    signOut: (state) => {
      state.isAuthenticated = false
      state.email = undefined
    },
  },
})

export const { signIn, signOut } = authSlice.actions
export default authSlice.reducer
